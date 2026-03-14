# 🚀 Установка локального сервера с MySQL

## Шаг 1: Установка Denwer/OpenServer/XAMPP

Выберите один из вариантов:

### Вариант А: Denwer (рекомендуется для Windows)
1. Скачайте Denwer с официального сайта
2. Установите в `C:\WebServers\`
3. Запустите Denwer

### Вариант Б: OpenServer
1. Скачайте с https://ospanel.io/
2. Установите
3. Запустите OpenServer
4. Убедитесь что MySQL работает

### Вариант В: XAMPP
1. Скачайте с https://www.apachefriends.org/
2. Установите
3. Запустите XAMPP Control Panel
4. Запустите MySQL

## Шаг 2: Создание базы данных

1. Откройте phpMyAdmin:
   - Denwer: http://localhost/Tools/phpMyAdmin/
   - OpenServer: http://localhost/openserver/phpmyadmin/
   - XAMPP: http://localhost/phpmyadmin/

2. Создайте новую базу данных:
   - Имя: `univer_app`
   - Кодировка: `utf8mb4_unicode_ci`

3. Импортируйте структуру:
   - Откройте вкладку "SQL"
   - Скопируйте содержимое файла `server/database.sql`
   - Нажмите "Выполнить"

## Шаг 3: Настройка сервера

1. Откройте терминал в папке `server`:
   ```bash
   cd server
   ```

2. Установите зависимости:
   ```bash
   npm install
   ```

3. Проверьте настройки в `.env`:
   ```
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=          # Ваш пароль от MySQL (обычно пустой)
   DB_NAME=univer_app
   DB_PORT=3306
   ```

4. Запустите сервер:
   ```bash
   npm start
   ```

   Для разработки с автоперезагрузкой:
   ```bash
   npm run dev
   ```

## Шаг 4: Запуск приложения Vue

1. Откройте новый терминал в корневой папке проекта
2. Запустите Vue:
   ```bash
   npm run dev
   ```

## Готово! 🎉

Теперь у вас работает:
- **Backend**: http://localhost:3000
- **Frontend**: http://localhost:5173
- **MySQL**: localhost:3306
- **API**: http://localhost:3000/api

## Проверка работы

Откройте в браузере:
- http://localhost:3000/api/health - должно показать `{"status":"OK"}`
- http://localhost:3000/api/stats - статистика базы данных

## Troubleshooting

### Ошибка подключения к MySQL
```
✅ Проверьте что MySQL запущен
✅ Проверьте порт в .env (обычно 3306)
✅ Проверьте пароль пользователя root
```

### Порт 3000 уже занят
Измените PORT в `.env` на другой (например, 3001)

### База данных не найдена
Убедитесь что создали базу `univer_app` в phpMyAdmin

## Преимущества MySQL

✅ **Надёжность** - данные не пропадут
✅ **Резервное копирование** - можно экспортировать базу
✅ **Многопользовательский доступ** - работа в сети
✅ **Большие объёмы** - миллионы записей
