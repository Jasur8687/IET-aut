@echo off
chcp 65001 > nul
echo ========================================
echo 🛠 Подготовка проекта (установка зависимостей)
echo ========================================
echo.
echo 1) Устанавливаем зависимости в корне...
if not exist "%~dp0node_modules" (
  echo Installing root dependencies...
  npm install
) else (
  echo Root node_modules already exists. Skipping npm install (you can remove node_modules to force reinstall).
)

echo.
echo 2) Устанавливаем зависимости для сервера...
cd /d "%~dp0server"
if not exist "node_modules" (
  echo Installing server dependencies...
  npm install
) else (
  echo Server node_modules already exists. Skipping npm install.
)

echo.
echo ✅ Установка завершена.
echo Теперь откройте два окна терминала:
echo - Запустите сервер: "START_SERVER.bat"
echo - Запустите фронт: "START_VUE.bat"
echo.
echo Советы:
echo - Если порт 3000 занят, откройте server\index.js и измените PORT через переменную окружения.
echo - Если вы хотите пересоздать зависимости: удалите node_modules и package-lock.json и запустите этот скрипт снова.

pause
