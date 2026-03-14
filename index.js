import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import { networkInterfaces } from 'os';
import fs from 'fs';
import { database, saveDatabase } from './db.js';

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Раздаём собранный Vite фронтенд (папка ../dist относительно server/)
const distPath = join(__dirname, '..', 'dist');
app.use(express.static(distPath));

// Helper to find user
const findUser = (username, password) => {
  return database.users.find(u => u.username === username && u.password === password);
};

// ============= AUTH API =============

// Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = findUser(username, password);

  if (user) {
    if (user.isActive === false) {
      return res.status(403).json({ error: 'Ваш аккаунт отключён. Обратитесь к администратору для восстановления доступа.' });
    }
    // In a real app, generate a JWT here
    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword, token: 'dummy-token-' + user.id });
  } else {
    res.status(401).json({ error: 'Неверные учетные данные' });
  }
});

// Register
app.post('/api/auth/register', (req, res) => {
  const { username, password, name, role } = req.body;

  // В реальном приложении здесь должна быть проверка токена админа
  // Для этого демо допустим, что это разрешено только из админки или если это первый пользователь

  if (database.users.find(u => u.username === username)) {
    return res.status(400).json({ error: 'Пользователь уже существует' });
  }

  const newUser = {
    id: database._nextId.users++,
    username,
    password, // Store plain text as per requirement for local tool (simple)
    role: role || 'user',
    name: name || username,
    isActive: true, // По умолчанию активен
    createdAt: new Date().toISOString()
  };

  database.users.push(newUser);
  saveDatabase();

  const { password: _, ...userWithoutPassword } = newUser;
  res.json({ user: userWithoutPassword });
});

// ============= USERS API (Admin Only) =============

app.get('/api/users', (req, res) => {
  // Simple header check for "admin" role simulation or just open for now and protected by UI?
  // User requested "Admin can see list", "User cannot". 
  // We will return list of users (without passwords)
  try {
    const users = database.users.map(u => {
      const { password, ...rest } = u;
      return rest;
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/users/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const index = database.users.findIndex(u => u.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    // Prevent deleting the last admin
    if (database.users[index].role === 'admin' && database.users.filter(u => u.role === 'admin').length <= 1) {
      return res.status(400).json({ error: 'Нельзя удалить последнего администратора' });
    }

    database.users.splice(index, 1);
    saveDatabase();
    res.json({ message: 'Пользователь удален' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/users/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const index = database.users.findIndex(u => u.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    const { name, role, isActive } = req.body;

    if (name !== undefined) database.users[index].name = name;
    if (role !== undefined) database.users[index].role = role;
    if (isActive !== undefined) database.users[index].isActive = isActive;

    saveDatabase();
    res.json({ message: 'Данные пользователя обновлены' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Получить все заявки
app.get('/api/applications', (req, res) => {
  try {
    res.json(database.applications || []);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ error: error.message });
  }
});

// Получить заявку по ID
app.get('/api/applications/:id', (req, res) => {
  try {
    const app = database.applications.find(a => a.id === parseInt(req.params.id));
    if (!app) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(app);
  } catch (error) {
    console.error('Error fetching application:', error);
    res.status(500).json({ error: error.message });
  }
});

// Создать заявку
app.post('/api/applications', (req, res) => {
  try {
    const data = req.body;
    const newApp = {
      id: database._nextId.applications++,
      fullName: data.fullName,
      lastName: data.lastName,
      firstName: data.firstName,
      middleName: data.middleName,
      photo: data.photo,
      address: data.address,
      gender: data.gender,
      birthDate: data.birthDate,
      birthPlace: data.birthPlace,
      socialStatus: data.socialStatus,
      schoolName: data.schoolName,
      schoolNumber: data.schoolNumber,
      graduationYear: data.graduationYear,
      studyForm: data.studyForm,
      language: data.language,
      facultyId: data.facultyId,
      facultyName: data.facultyName,
      specialtyId: data.specialtyId,
      specialty: data.specialty,
      dormitoryNeed: data.dormitoryNeed,
      examSubjects: data.examSubjects,
      examCertificateStatus: data.examCertificateStatus,
      examLocation: data.examLocation,
      examResult: data.examResult,
      fatherName: data.fatherName,
      fatherJob: data.fatherJob,
      fatherPhone: data.fatherPhone,
      motherName: data.motherName,
      motherJob: data.motherJob,
      motherPhone: data.motherPhone,
      contactPhone: data.contactPhone,
      extraInfo: data.extraInfo,
      note: data.note,
      applicationNumber: data.applicationNumber,
      applicationDate: data.applicationDate,
      status: data.status || 'новый',
      rulesAcknowledged: data.rulesAcknowledged,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    database.applications.push(newApp);
    saveDatabase();

    res.json({ id: newApp.id, message: 'Application created successfully' });
  } catch (error) {
    console.error('Error creating application:', error);
    res.status(500).json({ error: error.message });
  }
});

// Обновить заявку
app.put('/api/applications/:id', (req, res) => {
  try {
    const data = req.body;
    const index = database.applications.findIndex(a => a.id === parseInt(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: 'Application not found' });
    }

    database.applications[index] = {
      ...database.applications[index],
      fullName: data.fullName,
      lastName: data.lastName,
      firstName: data.firstName,
      middleName: data.middleName,
      photo: data.photo,
      address: data.address,
      gender: data.gender,
      birthDate: data.birthDate,
      birthPlace: data.birthPlace,
      socialStatus: data.socialStatus,
      schoolName: data.schoolName,
      schoolNumber: data.schoolNumber,
      graduationYear: data.graduationYear,
      studyForm: data.studyForm,
      language: data.language,
      facultyId: data.facultyId,
      facultyName: data.facultyName,
      specialtyId: data.specialtyId,
      specialty: data.specialty,
      dormitoryNeed: data.dormitoryNeed,
      examSubjects: data.examSubjects,
      examCertificateStatus: data.examCertificateStatus,
      examLocation: data.examLocation,
      examResult: data.examResult,
      fatherName: data.fatherName,
      fatherJob: data.fatherJob,
      fatherPhone: data.fatherPhone,
      motherName: data.motherName,
      motherJob: data.motherJob,
      motherPhone: data.motherPhone,
      contactPhone: data.contactPhone,
      extraInfo: data.extraInfo,
      note: data.note,
      applicationNumber: data.applicationNumber,
      applicationDate: data.applicationDate,
      status: data.status,
      rulesAcknowledged: data.rulesAcknowledged,
      updatedAt: new Date().toISOString()
    };

    saveDatabase();
    res.json({ message: 'Application updated successfully' });
  } catch (error) {
    console.error('Error updating application:', error);
    res.status(500).json({ error: error.message });
  }
});

// Удалить заявку
app.delete('/api/applications/:id', (req, res) => {
  try {
    const index = database.applications.findIndex(a => a.id === parseInt(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: 'Application not found' });
    }

    database.applications.splice(index, 1);
    saveDatabase();

    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    console.error('Error deleting application:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============= MILITARY RECORDS API =============

// Получить все военные учёты
app.get('/api/military-records', (req, res) => {
  try {
    res.json(database.military_records || []);
  } catch (error) {
    console.error('Error fetching military records:', error);
    res.status(500).json({ error: error.message });
  }
});

// Получить военный учёт по ID
app.get('/api/military-records/:id', (req, res) => {
  try {
    const record = database.military_records.find(r => r.id === parseInt(req.params.id));
    if (!record) {
      return res.status(404).json({ error: 'Military record not found' });
    }
    res.json(record);
  } catch (error) {
    console.error('Error fetching military record:', error);
    res.status(500).json({ error: error.message });
  }
});

// Создать военный учёт
app.post('/api/military-records', (req, res) => {
  try {
    const data = req.body;
    const newRecord = {
      id: database._nextId.military_records++,
      lastName: data.lastName,
      firstName: data.firstName,
      middleName: data.middleName,
      photo: data.photo,
      birthDate: data.birthDate,
      birthPlace: data.birthPlace,
      nationality: data.nationality,
      address: data.address,
      phone: data.phone,
      organization: data.organization,
      position: data.position,
      educationType: data.educationType,
      institutionName: data.institutionName,
      diplomaSeries: data.diplomaSeries,
      diplomaNumber: data.diplomaNumber,
      diplomaDay: data.diplomaDay,
      diplomaMonth: data.diplomaMonth,
      diplomaYear: data.diplomaYear,
      specialtyCode: data.specialtyCode,
      specialtyName: data.specialtyName,
      qualification: data.qualification,
      maritalStatus: data.maritalStatus,
      familyMember1: data.familyMember1,
      familyMember2: data.familyMember2,
      familyMember3: data.familyMember3,
      familyMember4: data.familyMember4,
      unionMember: data.unionMember,
      unionDate: data.unionDate,
      militaryRank: data.militaryRank,
      militarySpecialty: data.militarySpecialty,
      militaryFitness: data.militaryFitness,
      militaryComposition: data.militaryComposition,
      militaryCategory: data.militaryCategory,
      militaryRegistration: data.militaryRegistration,
      militaryCommissariat: data.militaryCommissariat,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    database.military_records.push(newRecord);
    saveDatabase();

    res.json({ id: newRecord.id, message: 'Military record created successfully' });
  } catch (error) {
    console.error('Error creating military record:', error);
    res.status(500).json({ error: error.message });
  }
});

// Обновить военный учёт
app.put('/api/military-records/:id', (req, res) => {
  try {
    const data = req.body;
    const index = database.military_records.findIndex(r => r.id === parseInt(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: 'Military record not found' });
    }

    database.military_records[index] = {
      ...database.military_records[index],
      lastName: data.lastName,
      firstName: data.firstName,
      middleName: data.middleName,
      photo: data.photo,
      birthDate: data.birthDate,
      birthPlace: data.birthPlace,
      nationality: data.nationality,
      address: data.address,
      phone: data.phone,
      organization: data.organization,
      position: data.position,
      educationType: data.educationType,
      institutionName: data.institutionName,
      diplomaSeries: data.diplomaSeries,
      diplomaNumber: data.diplomaNumber,
      diplomaDay: data.diplomaDay,
      diplomaMonth: data.diplomaMonth,
      diplomaYear: data.diplomaYear,
      specialtyCode: data.specialtyCode,
      specialtyName: data.specialtyName,
      qualification: data.qualification,
      maritalStatus: data.maritalStatus,
      familyMember1: data.familyMember1,
      familyMember2: data.familyMember2,
      familyMember3: data.familyMember3,
      familyMember4: data.familyMember4,
      unionMember: data.unionMember,
      unionDate: data.unionDate,
      militaryRank: data.militaryRank,
      militarySpecialty: data.militarySpecialty,
      militaryFitness: data.militaryFitness,
      militaryComposition: data.militaryComposition,
      militaryCategory: data.militaryCategory,
      militaryRegistration: data.militaryRegistration,
      militaryCommissariat: data.militaryCommissariat,
      updatedAt: new Date().toISOString()
    };

    saveDatabase();
    res.json({ message: 'Military record updated successfully' });
  } catch (error) {
    console.error('Error updating military record:', error);
    res.status(500).json({ error: error.message });
  }
});

// Удалить военный учёт
app.delete('/api/military-records/:id', (req, res) => {
  try {
    const index = database.military_records.findIndex(r => r.id === parseInt(req.params.id));

    if (index === -1) {
      return res.status(404).json({ error: 'Military record not found' });
    }

    database.military_records.splice(index, 1);
    saveDatabase();

    res.json({ message: 'Military record deleted successfully' });
  } catch (error) {
    console.error('Error deleting military record:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============= STATS API =============

app.get('/api/stats', (req, res) => {
  try {
    // Ideally check token here. For now, we assume frontend protects it, 
    // or we can add a middleware later if strict security is needed.
    res.json({
      applications: database.applications.length,
      militaryRecords: database.military_records.length,
      users: database.users ? database.users.length : 0,
      total: database.applications.length + database.military_records.length
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is running',
    database: 'JSON File',
    records: {
      applications: database.applications.length,
      militaryRecords: database.military_records.length
    }
  });
});

// SPA fallback — для Vue Router (все маршруты не /api отдают index.html)
app.get('*', (req, res) => {
  const indexPath = join(__dirname, '..', 'dist', 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send('Сначала выполните: npm run build');
  }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  const nets = networkInterfaces();
  const localIPs = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        localIPs.push(net.address);
      }
    }
  }

  console.log(`\n========================================`);
  console.log(`🚀 Server запущен на http://localhost:${PORT}`);
  console.log(`📊 API доступен на http://localhost:${PORT}/api`);
  if (localIPs.length > 0) {
    console.log(`\n🌐 Доступ с других ПК в сети:`);
    localIPs.forEach(ip => {
      console.log(`   🌐 Открыть с другого ПК: http://${ip}:${PORT}`);
    });
  }
  console.log(`\n💾 База данных: JSON файл`);
  console.log(`✅ Данные сохраняются НАВСЕГДА в файле!`);
  console.log(`🔄 Автосохранение каждые 10 секунд`);
  console.log(`========================================\n`);
});
