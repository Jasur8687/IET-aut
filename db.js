import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Путь к файлу базы данных JSON
const dbPath = join(__dirname, 'database.json');

// Структура базы данных
let database = {
  users: [],
  applications: [],
  military_records: [],
  _nextId: {
    users: 1,
    applications: 1,
    military_records: 1
  }
};

// Загрузка БД из файла
function loadDatabase() {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf8');
      database = JSON.parse(data);
      
      // Ensure users collection exists
      if (!database.users) {
        database.users = [];
        database._nextId.users = 1;
      }
      
      // Create default admin if no users
      if (database.users.length === 0) {
        database.users.push({
          id: database._nextId.users++,
          username: 'admin',
          password: 'admin123', // In a real app, hash this!
          role: 'admin',
          name: 'Administrator',
          createdAt: new Date().toISOString()
        });
        saveDatabase();
        console.log('👤 Default admin created: admin / admin123');
      }

      console.log('✅ База данных загружена из файла:', dbPath);
      console.log(`   👤 Пользователей: ${database.users.length}`);
      console.log(`   📊 Заявок: ${database.applications?.length || 0}`);
      console.log(`   📊 Военных учётов: ${database.military_records?.length || 0}`);
    } else {
      // Initialize with default admin
      database.users.push({
        id: database._nextId.users++,
        username: 'admin',
        password: 'admin123',
        role: 'admin',
        name: 'Administrator',
        createdAt: new Date().toISOString()
      });
      console.log('✅ Создана новая база данных:', dbPath);
      console.log('👤 Default admin created: admin / admin123');
      saveDatabase();
    }
  } catch (error) {
    console.error('❌ Ошибка загрузки БД:', error.message);
    database = {
      users: [],
      applications: [],
      military_records: [],
      _nextId: { users: 1, applications: 1, military_records: 1 }
    };
  }
}

// Сохранение БД в файл
function saveDatabase() {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(database, null, 2), 'utf8');
  } catch (error) {
    console.error('❌ Ошибка сохранения БД:', error.message);
  }
}

// Загружаем БД при старте
loadDatabase();

// Автосохранение каждые 10 секунд
setInterval(saveDatabase, 10000);

// Сохранение при завершении
process.on('exit', saveDatabase);
process.on('SIGINT', () => {
  console.log('\n💾 Сохранение базы данных...');
  saveDatabase();
  console.log('✅ База данных сохранена!');
  process.exit();
});
process.on('SIGTERM', () => {
  saveDatabase();
  process.exit();
});

console.log('💾 Файл базы данных:', dbPath);
console.log('📁 Данные сохраняются автоматически каждые 10 секунд');
console.log('✅ Данные НЕ пропадут - всё хранится в файле!');

export { database, saveDatabase };


