@echo off
setlocal

cd /d "%~dp0"
echo Installing dependencies in root and server...
npm run install:all

echo.
echo Done.
pause
