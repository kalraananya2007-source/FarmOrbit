CREATE DATABASE IF NOT EXISTS farmorbit;
USE farmorbit;
show databases;
-- 1. USERS (Register.jsx, login.jsx)
CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(15) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('Farmer', 'Buyer', 'Agriculture Expert') NOT NULL DEFAULT 'Farmer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. FARMER PROFILES (components/profile.jsx) - 1:1 with users
CREATE TABLE farmer_profiles (
  user_id INT PRIMARY KEY,
  village VARCHAR(100) NOT NULL,
  district VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- 3. FARMS (pages/MyFarms.jsx, utils/farmStorage.jsx) - 1:N with users
CREATE TABLE farms (
  farm_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  farm_name VARCHAR(100) NOT NULL,
  region ENUM(
    'North India',
    'South India',
    'East India',
    'West India',
    'Central India',
    'North East India'
  ) NOT NULL,
  state VARCHAR(100) NOT NULL,
  district VARCHAR(100) NOT NULL,
  area DECIMAL(10, 2) NOT NULL CHECK (area > 0),
  area_unit ENUM('acre', 'hectare') NOT NULL DEFAULT 'acre',
  latitude DECIMAL(9, 6),
  longitude DECIMAL(9, 6),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- 4. CROPS (pages/AddCrop.jsx, pages/MyCrop.jsx, components/farmer.jsx)
--    1:N with users, and optional 1:N with farms
CREATE TABLE crops (
  crop_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  farm_id INT,
  crop_name VARCHAR(100) NOT NULL,
  crop_type VARCHAR(100) NOT NULL,
  field_location VARCHAR(150) NOT NULL,
  planting_date DATE NOT NULL,
  status ENUM('Growing', 'Harvested') NOT NULL DEFAULT 'Growing',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  FOREIGN KEY (farm_id) REFERENCES farms(farm_id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

-- 5. CROP RECOMMENDATION CATALOG (weather/croprec.jsx)
CREATE TABLE crop_catalog (
  catalog_id INT AUTO_INCREMENT PRIMARY KEY,
  crop_name VARCHAR(100) NOT NULL UNIQUE,
  season ENUM('Kharif', 'Rabi') NOT NULL,
  water_requirement ENUM('Low', 'Medium', 'High') NOT NULL,
  temperature_range ENUM('Below 15', '15-25', 'Above 25') NOT NULL,
  goal ENUM('Food grains', 'Oilseeds', 'Cash crops', 'Vegetables') NOT NULL,
  duration_category ENUM('Short', 'Medium', 'Long') NOT NULL,
  growing_days VARCHAR(50) NOT NULL,
  description TEXT NOT NULL
);

-- 6. SOIL TYPES & M:N MAPPING (Resolves multi-valued 'soil' attribute for 1NF)
CREATE TABLE soil_types (
  soil_id INT AUTO_INCREMENT PRIMARY KEY,
  soil_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE crop_soil_mapping (
  catalog_id INT NOT NULL,
  soil_id INT NOT NULL,
  PRIMARY KEY (catalog_id, soil_id),
  FOREIGN KEY (catalog_id) REFERENCES crop_catalog(catalog_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  FOREIGN KEY (soil_id) REFERENCES soil_types(soil_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- 7. LAND SIZES & M:N MAPPING (Resolves multi-valued 'land' attribute for 1NF)
CREATE TABLE land_sizes (
  land_id INT AUTO_INCREMENT PRIMARY KEY,
  land_label VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE crop_land_mapping (
  catalog_id INT NOT NULL,
  land_id INT NOT NULL,
  PRIMARY KEY (catalog_id, land_id),
  FOREIGN KEY (catalog_id) REFERENCES crop_catalog(catalog_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  FOREIGN KEY (land_id) REFERENCES land_sizes(land_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- 8. MANDIS & MANDI PRICES (weather/marketprice.jsx, NearbyMandiComparison.jsx)
--    1:N relationship (Separates mandi details from daily commodity prices for 2NF/3NF)
CREATE TABLE mandis (
  mandi_id INT AUTO_INCREMENT PRIMARY KEY,
  market_name VARCHAR(150) NOT NULL,
  district VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  latitude DECIMAL(9, 6),
  longitude DECIMAL(9, 6),
  UNIQUE (market_name, district, state)
);

CREATE TABLE mandi_prices (
  price_id INT AUTO_INCREMENT PRIMARY KEY,
  mandi_id INT NOT NULL,
  commodity VARCHAR(100) NOT NULL,
  min_price DECIMAL(10, 2),
  max_price DECIMAL(10, 2),
  modal_price DECIMAL(10, 2),
  arrival_date DATE NOT NULL,
  UNIQUE (mandi_id, commodity, arrival_date),
  FOREIGN KEY (mandi_id) REFERENCES mandis(mandi_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

show tables;