DELIMITER //

-- Procedure 1: Add a new crop for a farmer (AddCrop.jsx)
CREATE PROCEDURE sp_add_crop(
  IN p_user_id INT,
  IN p_farm_id INT,
  IN p_crop_name VARCHAR(100),
  IN p_crop_type VARCHAR(100),
  IN p_field_location VARCHAR(150),
  IN p_planting_date DATE,
  IN p_status VARCHAR(20)
)
BEGIN
  IF TRIM(p_crop_name) = '' OR TRIM(p_crop_type) = '' OR TRIM(p_field_location) = '' THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Crop name, type, and field location cannot be empty.';
  ELSE
    INSERT INTO crops (user_id, farm_id, crop_name, crop_type, field_location, planting_date, status)
    VALUES (p_user_id, p_farm_id, TRIM(p_crop_name), TRIM(p_crop_type), TRIM(p_field_location), p_planting_date, p_status);
  END IF;
END //

-- Procedure 2: Update a crop's status or details (MyCrop.jsx)
CREATE PROCEDURE sp_update_crop_status(
  IN p_crop_id INT,
  IN p_new_status VARCHAR(20)
)
BEGIN
  IF p_new_status NOT IN ('Growing', 'Harvested') THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Invalid crop status. Must be Growing or Harvested.';
  END IF;

  UPDATE crops
  SET status = p_new_status
  WHERE crop_id = p_crop_id;

  IF ROW_COUNT() = 0 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Crop ID not found.';
  END IF;
END //

-- Procedure 3: Find recommended crops using the 7 form filters (croprec.jsx)
CREATE PROCEDURE sp_recommend_crops(
  IN p_season VARCHAR(20),
  IN p_soil VARCHAR(50),
  IN p_water VARCHAR(20),
  IN p_temperature VARCHAR(20),
  IN p_land VARCHAR(50),
  IN p_goal VARCHAR(50),
  IN p_duration VARCHAR(20)
)
BEGIN
  SELECT DISTINCT
    cc.catalog_id,
    cc.crop_name,
    cc.season,
    cc.water_requirement,
    cc.growing_days,
    cc.description
  FROM crop_catalog cc
  INNER JOIN crop_soil_mapping csm ON cc.catalog_id = csm.catalog_id
  INNER JOIN soil_types st ON csm.soil_id = st.soil_id
  INNER JOIN crop_land_mapping clm ON cc.catalog_id = clm.catalog_id
  INNER JOIN land_sizes ls ON clm.land_id = ls.land_id
  WHERE cc.season = p_season
    AND st.soil_name = p_soil
    AND cc.water_requirement = p_water
    AND cc.temperature_range = p_temperature
    AND ls.land_label = p_land
    AND cc.goal = p_goal
    AND cc.duration_category = p_duration;
END //

-- Procedure 4: Compare mandi prices for a crop & return lowest/highest modal price (NearbyMandiComparison.jsx)
CREATE PROCEDURE sp_compare_mandi_prices(
  IN p_commodity VARCHAR(100),
  IN p_district VARCHAR(100),
  OUT p_lowest_price DECIMAL(10, 2),
  OUT p_highest_price DECIMAL(10, 2)
)
BEGIN
  SELECT MIN(mp.modal_price), MAX(mp.modal_price)
  INTO p_lowest_price, p_highest_price
  FROM mandi_prices mp
  INNER JOIN mandis m ON mp.mandi_id = m.mandi_id
  WHERE mp.commodity = p_commodity
    AND (p_district IS NULL OR p_district = '' OR m.district = p_district);

  SELECT
    m.market_name,
    m.district,
    m.state,
    mp.commodity,
    mp.min_price,
    mp.max_price,
    mp.modal_price,
    mp.arrival_date
  FROM mandi_prices mp
  INNER JOIN mandis m ON mp.mandi_id = m.mandi_id
  WHERE mp.commodity = p_commodity
    AND (p_district IS NULL OR p_district = '' OR m.district = p_district)
  ORDER BY mp.modal_price ASC;
END //

-- Procedure 5: Cursor + WHILE loop + NOT FOUND handler to count Growing & Harvested crops (farmer.jsx)
CREATE PROCEDURE sp_get_farmer_crop_summary_cursor(
  IN p_user_id INT,
  OUT p_growing_count INT,
  OUT p_harvested_count INT
)
BEGIN
  DECLARE v_done INT DEFAULT 0;
  DECLARE v_status VARCHAR(20);

  DECLARE crop_cursor CURSOR FOR
    SELECT status FROM crops WHERE user_id = p_user_id;

  DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_done = 1;

  SET p_growing_count = 0;
  SET p_harvested_count = 0;

  OPEN crop_cursor;
  FETCH crop_cursor INTO v_status;

  WHILE v_done = 0 DO
    IF v_status = 'Growing' THEN
      SET p_growing_count = p_growing_count + 1;
    ELSE
      SET p_harvested_count = p_harvested_count + 1;
    END IF;
    FETCH crop_cursor INTO v_status;
  END WHILE;

  CLOSE crop_cursor;
END //

DELIMITER ;

/*test command*/
CALL sp_recommend_crops('Rabi', 'Loamy', 'Medium', '15-25', '1-5 acres', 'Food grains', 'Medium');

CALL sp_compare_mandi_prices('Wheat', '', @low, @high);
SELECT @low AS lowest_modal_price, @high AS highest_modal_price;

CALL sp_get_farmer_crop_summary_cursor(1, @growing, @harvested);
SELECT @growing AS growing_crops, @harvested AS harvested_crops;