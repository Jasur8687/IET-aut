@echo off
chcp 65001 > nul
cls
echo ========================================
echo 📋 ИНСТРУКЦИЯ ПО УСТАНОВКЕ MySQL
echo ========================================
echo.
echo 1️⃣  Установите локальный сервер (выберите один):
echo.
echo    🥇 XAMPP (РЕКОМЕНДУЮ - легкий ~150 МБ):
echo       - Скачайте: https://www.apachefriends.org/
echo       - Простой, быстрый, популярный
echo       - MySQL 8.0, phpMyAdmin включен
echo.
echo    🥈 Laragon (~200 МБ - легкий и быстрый):
echo       - Скачайте: https://laragon.org/download/
echo       - Автоматическая настройка, современный
echo.
echo    🥉 OpenServer Basic (~300 МБ):
echo       - Скачайте: https://ospanel.io/download/
echo       - На русском, много функций
echo.
echo 2️⃣  Запустите сервер:
echo    XAMPP: Откройте XAMPP Control Panel → Start Apache + MySQL
echo    Laragon: Запустите Laragon → Start All
echo    OpenServer: Нажмите зелёный флаг
echo.
echo 3️⃣  Откройте phpMyAdmin:
echo    XAMPP: http://localhost/phpmyadmin/
echo    Laragon: http://localhost/phpmyadmin/
echo    OpenServer: http://localhost/openserver/phpmyadmin/
echo.
echo 4️⃣  Создайте базу данных:
echo    - Имя: univer_app
echo    - Кодировка: utf8mb4_unicode_ci
echo.
echo 5️⃣  Импортируйте структуру:
echo    - Вкладка "SQL"
echo    - Скопируйте содержимое server/database.sql
echo    - Нажмите "Выполнить"
echo.
echo 6️⃣  Настройте подключение:
echo    - Откройте server/.env
echo    - Проверьте DB_PASSWORD (обычно пустой)
echo.
echo 7️⃣  Запустите сервер:
echo    - Двойной клик на START_SERVER.bat
echo.
echo 8️⃣  Запустите Vue:
echo    - Двойной клик на START_VUE.bat
echo.
echo ========================================
echo 📂 Файл server/database.sql откроется
echo    Скопируйте его содержимое в phpMyAdmin
echo ========================================
echo.
pause

notepad "server\database.sql"
