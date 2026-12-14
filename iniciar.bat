@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 server.py
  goto fim
)
where python >nul 2>nul
if %errorlevel%==0 (
  python server.py
  goto fim
)
echo Python 3 nao encontrado. Instale em https://www.python.org/downloads/
:fim
pause
