@echo off
chcp 65001 > nul
echo ========================================
echo    Запуск сервера
echo ========================================
echo.

cd /d "%~dp0server"

echo 📦 Проверка зависимостей...
if not exist "node_modules" (
    echo ⚠️  Зависимости не найдены, устанавливаю...
    call npm install
)

echo.
echo 🚀 Запуск сервера...
echo.
call npm start

pause
