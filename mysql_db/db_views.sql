USE farmorbit;

-- View 1: Farmer complete profile (Profile.jsx)
CREATE OR REPLACE VIEW vw_farmer_full_profile AS
SELECT
  u.user_id,
  u.name AS full_name,
  u.email,
  u.phone,
  u.role,
  fp.village,
  fp.district,
  fp.state
FROM users u
INNER JOIN farmer_profiles fp ON u.user_id = fp.user_id;

-- View 2: Crop list with farmer and farm details (MyCrop.jsx & farmer.jsx)
CREATE OR REPLACE VIEW vw_farmer_crop_dashboard AS
SELECT
  c.crop_id,
  u.user_id,
  u.name AS farmer_name,
  f.farm_name,
  c.crop_name,
  c.crop_type,
  c.field_location,
  c.planting_date,
  c.status
FROM crops c
INNER JOIN users u ON c.user_id = u.user_id
LEFT JOIN farms f ON c.farm_id = f.farm_id;

-- View 3: Farmer dashboard summary statistics (farmer.jsx stat cards)
CREATE OR REPLACE VIEW vw_farmer_summary_stats AS
SELECT
  u.user_id,
  u.name AS farmer_name,
  COUNT(DISTINCT f.farm_id) AS total_farms,
  COUNT(DISTINCT c.crop_id) AS total_crops,
  COUNT(DISTINCT CASE WHEN c.status = 'Growing' THEN c.crop_id END) AS growing_crops,
  COUNT(DISTINCT CASE WHEN c.status = 'Harvested' THEN c.crop_id END) AS harvested_crops
FROM users u
LEFT JOIN farms f ON u.user_id = f.user_id
LEFT JOIN crops c ON u.user_id = c.user_id
WHERE u.role = 'Farmer'
GROUP BY u.user_id, u.name;

-- View 4: Crop recommendation catalog with soil & land mappings (croprec.jsx)
CREATE OR REPLACE VIEW vw_crop_recommendation_details AS
SELECT
  cc.catalog_id,
  cc.crop_name,
  cc.season,
  cc.water_requirement,
  cc.temperature_range,
  cc.goal,
  cc.duration_category,
  cc.growing_days,
  st.soil_name,
  ls.land_label
FROM crop_catalog cc
INNER JOIN crop_soil_mapping csm ON cc.catalog_id = csm.catalog_id
INNER JOIN soil_types st ON csm.soil_id = st.soil_id
INNER JOIN crop_land_mapping clm ON cc.catalog_id = clm.catalog_id
INNER JOIN land_sizes ls ON clm.land_id = ls.land_id;

-- View 5: Mandi market prices with mandi location (marketprice.jsx & NearbyMandiComparison.jsx)
CREATE OR REPLACE VIEW vw_mandi_market_prices AS
SELECT
  mp.price_id,
  m.mandi_id,
  m.market_name,
  m.district,
  m.state,
  m.latitude,
  m.longitude,
  mp.commodity,
  mp.min_price,
  mp.max_price,
  mp.modal_price,
  mp.arrival_date
FROM mandi_prices mp
INNER JOIN mandis m ON mp.mandi_id = m.mandi_id;