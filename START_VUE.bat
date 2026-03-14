@echo off
chcp 65001 > nul
echo ========================================
echo 🎨 Запуск Vue Frontend
echo ========================================
echo.
echo Убедитесь что сервер запущен!
echo (запустите START_SERVER.bat в другом окне)
echo.
echo ========================================
echo.

cd /d "%~dp0"

echo 🚀 Запуск Vue...
echo.
call npm run dev

pause
