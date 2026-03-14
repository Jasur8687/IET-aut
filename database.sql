-- Создание базы данных
CREATE DATABASE IF NOT EXISTS univer_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE univer_app;

-- Таблица для заявок студентов
CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(100),
  first_name VARCHAR(100),
  middle_name VARCHAR(100),
  photo TEXT,
  address TEXT,
  gender VARCHAR(20),
  birth_date DATE,
  birth_place VARCHAR(255),
  social_status VARCHAR(100),
  
  -- Школа
  school_name VARCHAR(255),
  school_number VARCHAR(50),
  graduation_year VARCHAR(10),
  
  -- Учёба
  study_form VARCHAR(100),
  language VARCHAR(100),
  faculty_id VARCHAR(50),
  faculty_name VARCHAR(255),
  specialty_id VARCHAR(50),
  specialty VARCHAR(255),
  dormitory_need VARCHAR(50),
  
  -- Экзамены
  exam_subjects TEXT,
  exam_certificate_status VARCHAR(100),
  exam_location VARCHAR(255),
  exam_result VARCHAR(100),
  
  -- Родители
  father_name VARCHAR(255),
  father_job VARCHAR(255),
  father_phone VARCHAR(50),
  mother_name VARCHAR(255),
  mother_job VARCHAR(255),
  mother_phone VARCHAR(50),
  contact_phone VARCHAR(50),
  
  -- Дополнительно
  extra_info TEXT,
  note TEXT,
  application_number VARCHAR(100),
  application_date DATE,
  status VARCHAR(50) DEFAULT 'новый',
  rules_acknowledged VARCHAR(10),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_last_name (last_name),
  INDEX idx_faculty (faculty_id),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Таблица для военного учёта
CREATE TABLE IF NOT EXISTS military_records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  
  -- Личные данные
  last_name VARCHAR(100) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100),
  photo TEXT,
  birth_date DATE NOT NULL,
  birth_place VARCHAR(255) NOT NULL,
  nationality VARCHAR(100),
  address TEXT NOT NULL,
  phone VARCHAR(50),
  
  -- Организация
  organization VARCHAR(255),
  position VARCHAR(255),
  
  -- Образование
  education_type VARCHAR(100),
  institution_name VARCHAR(255),
  diploma_series VARCHAR(50),
  diploma_number VARCHAR(100),
  diploma_day VARCHAR(2),
  diploma_month VARCHAR(20),
  diploma_year VARCHAR(4),
  specialty_code VARCHAR(50),
  specialty_name VARCHAR(255),
  qualification VARCHAR(255),
  
  -- Семья
  marital_status VARCHAR(50),
  family_member_1 VARCHAR(255),
  family_member_2 VARCHAR(255),
  family_member_3 VARCHAR(255),
  family_member_4 VARCHAR(255),
  
  -- Профсоюз
  union_member VARCHAR(50),
  union_date DATE,
  
  -- Военные данные
  military_rank VARCHAR(100),
  military_specialty VARCHAR(255),
  military_fitness VARCHAR(100),
  military_composition VARCHAR(100),
  military_category VARCHAR(100),
  military_registration VARCHAR(255),
  military_commissariat VARCHAR(255),
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_last_name (last_name),
  INDEX idx_organization (organization),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
