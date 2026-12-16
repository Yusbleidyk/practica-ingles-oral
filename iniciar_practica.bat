@echo off
REM Levanta el servidor local de practica de pronunciacion y abre el navegador.
REM Doble clic en este archivo es todo lo que hace falta.

cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo No encontre el entorno virtual .venv en esta carpeta.
    echo Corre primero: uv venv
    echo y despues instala las dependencias con uv pip install.
    pause
    exit /b 1
)

echo Iniciando el servidor local... dejá esta ventana abierta mientras practicás.
start "" cmd /c "timeout /t 4 /nobreak >nul && start https://127.0.0.1:8000/"
.venv\Scripts\python.exe server.py
pause
