"""Servidor local para la practica de pronunciacion.

Hace tres cosas:
1. Sirve estructuras_orales.html y sus datos por HTTPS, para que el
   navegador lo trate como un "contexto seguro" y no bloquee el microfono.
2. Expone POST /api/transcribir: recibe el audio grabado en el navegador y lo
   transcribe con el modelo Whisper local (whisper-small-model/small.pt), sin
   salir a internet. Esto evita el error "network" de la API de reconocimiento
   de voz de Chrome, que depende de los servidores de Google y la VPN
   corporativa de Walmart la bloquea.
3. Escucha en todas las interfaces de red (0.0.0.0), asi que tambien se
   puede abrir desde el celular u otra compu conectados a la misma Wi-Fi,
   usando la IP local que el script imprime al arrancar.

Correr con: .venv\\Scripts\\python.exe server.py
(o hace doble clic en iniciar_practica.bat, que hace todo esto solo).
"""

import os
import tempfile
from pathlib import Path

import whisper
from fastapi import FastAPI, UploadFile
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from certificado import asegurar_certificado, obtener_ip_local

BASE_DIR = Path(__file__).parent
MODEL_PATH = BASE_DIR / "whisper-small-model" / "small.pt"
FFMPEG_BIN = BASE_DIR / "ffmpeg-9.1-full_build" / "bin"
CARPETA_CERTS = BASE_DIR / "certs"

# whisper llama al ejecutable "ffmpeg" por linea de comandos para decodificar
# el audio. Si no esta en el PATH del sistema, se lo agregamos para esta
# sesion del servidor nada mas (no toca el PATH global de Windows).
if FFMPEG_BIN.exists():
    os.environ["PATH"] = str(FFMPEG_BIN) + os.pathsep + os.environ.get("PATH", "")

app = FastAPI(title="Practica de pronunciacion - servidor local")

print("Cargando el modelo Whisper local (small)... puede tardar un momento.")
modelo = whisper.load_model(str(MODEL_PATH), device="cpu")
print("Modelo cargado. Servidor listo.")


@app.post("/api/transcribir")
async def transcribir(audio: UploadFile):
    """Recibe un clip de audio (webm/ogg/wav) grabado en el navegador y
    devuelve el texto en ingles que Whisper entendio."""
    sufijo = Path(audio.filename or "clip.webm").suffix or ".webm"
    with tempfile.NamedTemporaryFile(suffix=sufijo, delete=False) as temp:
        temp.write(await audio.read())
        ruta_temporal = temp.name

    try:
        resultado = modelo.transcribe(ruta_temporal, language="en", fp16=False)
        texto = resultado["text"].strip()
        return JSONResponse({"texto": texto})
    except Exception as error:  # noqa: BLE001 - lo mostramos tal cual al frontend
        return JSONResponse({"error": str(error)}, status_code=500)
    finally:
        os.unlink(ruta_temporal)


@app.get("/")
async def index():
    return FileResponse(BASE_DIR / "estructuras_orales.html")


# Sirve estructuras_data.js, estructuras_funciones.js y cualquier otro
# archivo estatico de la carpeta directamente por su nombre.
app.mount("/", StaticFiles(directory=BASE_DIR), name="estaticos")


if __name__ == "__main__":
    import uvicorn

    ip_lan = obtener_ip_local()
    ruta_cert, ruta_key = asegurar_certificado(CARPETA_CERTS, ip_lan)

    print("\n" + "=" * 60)
    print("Practica de pronunciacion lista. Abrila en:")
    print(f"  En esta PC:          https://127.0.0.1:8000/")
    print(f"  Desde el celular u otra compu en la misma red Wi-Fi:")
    print(f"                       https://{ip_lan}:8000/")
    print("El navegador va a avisar que el certificado no es de confianza")
    print("(es autofirmado, normal). Eleji 'Avanzado' -> 'Continuar igual'.")
    print("=" * 60 + "\n")

    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        ssl_certfile=str(ruta_cert),
        ssl_keyfile=str(ruta_key),
    )
