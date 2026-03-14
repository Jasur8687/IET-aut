@echo off
chcp 65001 > nul
title Система учёта студентов

echo ========================================
echo   СИСТЕМА УЧЁТА СТУДЕНТОВ
echo ========================================
echo.
echo Запуск сервера...
echo.

cd /d "%~dp0server"

if not exist "node_modules" (
    echo Установка зависимостей (первый запуск)...
    call npm install
    echo.
)

echo Сервер запускается...
echo После запуска откройте браузер по ссылке из консоли.
echo.
echo Для остановки нажмите Ctrl+C
echo.

call node index.js

pause
