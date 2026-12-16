"""Genera (una sola vez) un certificado HTTPS autofirmado para que el
servidor de practica se pueda abrir desde el celular u otra compu en la
misma red Wi-Fi, no solo desde esta maquina.

Por que hace falta: los navegadores solo dejan usar el microfono
(getUserMedia) en un "contexto seguro" -- https, o http sobre localhost.
http://192.168.x.x (la IP de tu PC en la red local) NO cuenta como seguro,
asi que sin HTTPS el microfono no andaria desde el celular.
"""
import datetime
import ipaddress
import socket
from pathlib import Path

from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.x509.oid import NameOID


def obtener_ip_local() -> str:
    """Devuelve la IP de esta PC dentro de la red local (la que ve el celular).

    El truco: abrimos un socket UDP "hacia" una IP publica sin mandar datos
    de verdad, solo para que el sistema operativo elija cual es la interfaz
    de red (y por lo tanto la IP) que usaria para salir a internet.
    """
    socket_temporal = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        socket_temporal.connect(("8.8.8.8", 80))
        return socket_temporal.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        socket_temporal.close()


def asegurar_certificado(carpeta_certs: Path, ip_lan: str) -> tuple[Path, Path]:
    """Devuelve (ruta_cert, ruta_key), generando el par si todavia no existe."""
    carpeta_certs.mkdir(exist_ok=True)
    ruta_cert = carpeta_certs / "cert.pem"
    ruta_key = carpeta_certs / "key.pem"
    if ruta_cert.exists() and ruta_key.exists():
        return ruta_cert, ruta_key

    clave_privada = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    nombre = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "practica-ingles.local")])

    nombres_alternativos = [
        x509.DNSName("localhost"),
        x509.IPAddress(ipaddress.ip_address("127.0.0.1")),
    ]
    try:
        nombres_alternativos.append(x509.IPAddress(ipaddress.ip_address(ip_lan)))
    except ValueError:
        pass  # si no se pudo detectar una IP valida, el cert igual sirve para localhost

    ahora = datetime.datetime.now(datetime.timezone.utc)
    certificado = (
        x509.CertificateBuilder()
        .subject_name(nombre)
        .issuer_name(nombre)
        .public_key(clave_privada.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(ahora)
        .not_valid_after(ahora + datetime.timedelta(days=3650))
        .add_extension(x509.SubjectAlternativeName(nombres_alternativos), critical=False)
        .sign(clave_privada, hashes.SHA256())
    )

    ruta_key.write_bytes(
        clave_privada.private_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PrivateFormat.TraditionalOpenSSL,
            encryption_algorithm=serialization.NoEncryption(),
        )
    )
    ruta_cert.write_bytes(certificado.public_bytes(serialization.Encoding.PEM))
    return ruta_cert, ruta_key
