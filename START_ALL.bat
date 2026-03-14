@echo off
chcp 65001 > nul
echo ========================================
echo 🚀 Запуск сервера и фронтенда
echo ========================================
echo.
echo Откроются два окна: в одном сервер, в другом фронтенд.
echo Если нужно остановить — закройте окна или используйте Ctrl+C внутри них.
echo.

rem Запускаем START_SERVER.bat в новом окне с заголовком Server
start "Server" cmd /k "%~dp0START_SERVER.bat"

rem Небольшая пауза, чтобы диалог установки зависимостей сервера не мешал фронтенду
timeout /t 1 > nul

rem Запускаем START_VUE.bat в новом окне с заголовком Frontend
start "Frontend" cmd /k "%~dp0START_VUE.bat"

exit 0
