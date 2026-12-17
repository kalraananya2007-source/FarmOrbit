DELIMITER //

-- Trigger 1: Normalize email & validate 10-digit phone before inserting a user (Register.jsx)
CREATE TRIGGER trg_before_user_insert
BEFORE INSERT ON users
FOR EACH ROW
BEGIN
  SET NEW.email = LOWER(TRIM(NEW.email));
  SET NEW.name = TRIM(NEW.name);

  IF CHAR_LENGTH(TRIM(NEW.phone)) < 10 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Phone number must be at least 10 digits.';
  END IF;
END //

-- Trigger 2: Auto-create a default profile row when a new Farmer registers (profile.jsx)
CREATE TRIGGER trg_after_farmer_insert
AFTER INSERT ON users
FOR EACH ROW
BEGIN
  IF NEW.role = 'Farmer' THEN
    INSERT INTO farmer_profiles (user_id, village, district, state)
    VALUES (NEW.user_id, 'Not Specified', 'Not Specified', 'Not Specified');
  END IF;
END //

-- Trigger 3: Validate positive farm area & trim farm name before inserting a farm (MyFarms.jsx)
CREATE TRIGGER trg_before_farm_insert
BEFORE INSERT ON farms
FOR EACH ROW
BEGIN
  SET NEW.farm_name = TRIM(NEW.farm_name);

  IF NEW.area <= 0 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Farm area must be greater than zero.';
  END IF;
END //

-- Trigger 4: Prevent changing a Harvested crop back to Growing (MyCrop.jsx)
CREATE TRIGGER trg_before_crop_update
BEFORE UPDATE ON crops
FOR EACH ROW
BEGIN
  IF OLD.status = 'Harvested' AND NEW.status = 'Growing' THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'A harvested crop cannot be changed back to Growing.';
  END IF;
END //

-- Trigger 5: Validate min, modal, and max mandi prices before inserting (marketprice.jsx)
CREATE TRIGGER trg_before_mandi_price_insert
BEFORE INSERT ON mandi_prices
FOR EACH ROW
BEGIN
  IF NEW.min_price IS NOT NULL AND NEW.max_price IS NOT NULL AND NEW.min_price > NEW.max_price THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Minimum price cannot be greater than maximum price.';
  END IF;

  IF NEW.modal_price IS NOT NULL AND NEW.min_price IS NOT NULL AND NEW.modal_price < NEW.min_price THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Modal price cannot be less than minimum price.';
  END IF;

  IF NEW.modal_price IS NOT NULL AND NEW.max_price IS NOT NULL AND NEW.modal_price > NEW.max_price THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Modal price cannot exceed maximum price.';
  END IF;
END //

DELIMITER ;

-- Test Trigger 1 & 2: Register a new farmer (lowercase email + auto profile row)
INSERT INTO users (name, email, phone, password, role)
VALUES ('  Amanpreet Kaur ', 'AMAN.KAUR@FARMORBIT.IN', '9876543299', '$2b$10$hashdemo21', 'Farmer');
SELECT * FROM farmer_profiles WHERE user_id = LAST_INSERT_ID();

-- Test Trigger 4: Should raise error (crop_id = 3 is already 'Harvested')
UPDATE crops SET status = 'Growing' WHERE crop_id = 3;