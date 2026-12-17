DELIMITER //

-- Function 1: Count total crops of a farmer (farmer.jsx)
CREATE FUNCTION fn_count_farmer_crops(p_user_id INT)
RETURNS INT
READS SQL DATA
BEGIN
  DECLARE v_total INT DEFAULT 0;
  SELECT COUNT(*) INTO v_total
  FROM crops
  WHERE user_id = p_user_id;
  RETURN v_total;
END //

-- Function 2: Count currently growing crops of a farmer (farmer.jsx)
CREATE FUNCTION fn_count_growing_crops(p_user_id INT)
RETURNS INT
READS SQL DATA
BEGIN
  DECLARE v_growing INT DEFAULT 0;
  SELECT COUNT(*) INTO v_growing
  FROM crops
  WHERE user_id = p_user_id AND status = 'Growing';
  RETURN v_growing;
END //

-- Function 3: Total farm area in acres (converts hectares to acres) (MyFarms.jsx)
CREATE FUNCTION fn_total_farm_area_acres(p_user_id INT)
RETURNS DECIMAL(10, 2)
READS SQL DATA
BEGIN
  DECLARE v_total_area DECIMAL(10, 2) DEFAULT 0.00;
  SELECT IFNULL(
    SUM(CASE WHEN area_unit = 'hectare' THEN area * 2.471 ELSE area END),
    0.00
  ) INTO v_total_area
  FROM farms
  WHERE user_id = p_user_id;
  RETURN v_total_area;
END //

-- Function 4: Return farmer activity status ('Active' or 'Not Active') (farmer.jsx)
CREATE FUNCTION fn_farm_activity_status(p_user_id INT)
RETURNS VARCHAR(20)
READS SQL DATA
BEGIN
  DECLARE v_count INT DEFAULT 0;
  SELECT COUNT(*) INTO v_count
  FROM crops
  WHERE user_id = p_user_id;

  IF v_count > 0 THEN
    RETURN 'Active';
  ELSE
    RETURN 'Not Active';
  END IF;
END //

-- Function 5: Calculate mandi price spread (max_price - min_price) (marketprice.jsx)
CREATE FUNCTION fn_price_spread(p_min DECIMAL(10, 2), p_max DECIMAL(10, 2))
RETURNS DECIMAL(10, 2)
DETERMINISTIC
BEGIN
  IF p_min IS NULL OR p_max IS NULL THEN
    RETURN 0.00;
  END IF;
  RETURN p_max - p_min;
END //

DELIMITER ;

/*test command*/
SELECT name, fn_count_farmer_crops(user_id) AS total_crops,
       fn_count_growing_crops(user_id) AS growing_crops,
       fn_total_farm_area_acres(user_id) AS area_acres,
       fn_farm_activity_status(user_id) AS activity
FROM users WHERE user_id IN (1, 2, 19);

SELECT commodity, min_price, max_price, fn_price_spread(min_price, max_price) AS spread
FROM mandi_prices LIMIT 5;