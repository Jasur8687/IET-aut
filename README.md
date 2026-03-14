







3. Импортируйте структуру:
   - Откройте вкладку "SQL"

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


