USE farmorbit;

-- =========================================================
-- 1. USERS (20 records: 18 Farmers, 1 Buyer, 1 Expert)
-- =========================================================
INSERT INTO users (user_id, name, email, phone, password, role) VALUES
(1, 'Rahul Kumar', 'rahul.kumar@farmorbit.in', '9876543210', '$2b$10$hashdemo01', 'Farmer'),
(2, 'Gurpreet Singh', 'gurpreet.singh@farmorbit.in', '9876543211', '$2b$10$hashdemo02', 'Farmer'),
(3, 'Harjinder Kaur', 'harjinder.kaur@farmorbit.in', '9876543212', '$2b$10$hashdemo03', 'Farmer'),
(4, 'Suresh Patel', 'suresh.patel@farmorbit.in', '9876543213', '$2b$10$hashdemo04', 'Farmer'),
(5, 'Ramesh Yadav', 'ramesh.yadav@farmorbit.in', '9876543214', '$2b$10$hashdemo05', 'Farmer'),
(6, 'Manpreet Gill', 'manpreet.gill@farmorbit.in', '9876543215', '$2b$10$hashdemo06', 'Farmer'),
(7, 'Mahesh Deshmukh', 'mahesh.deshmukh@farmorbit.in', '9876543216', '$2b$10$hashdemo07', 'Farmer'),
(8, 'Anil Sharma', 'anil.sharma@farmorbit.in', '9876543217', '$2b$10$hashdemo08', 'Farmer'),
(9, 'Rajesh Verma', 'rajesh.verma@farmorbit.in', '9876543218', '$2b$10$hashdemo09', 'Farmer'),
(10, 'Vikram Choudhary', 'vikram.choudhary@farmorbit.in', '9876543219', '$2b$10$hashdemo10', 'Farmer'),
(11, 'Kiran Reddy', 'kiran.reddy@farmorbit.in', '9876543220', '$2b$10$hashdemo11', 'Farmer'),
(12, 'Subhash Das', 'subhash.das@farmorbit.in', '9876543221', '$2b$10$hashdemo12', 'Farmer'),
(13, 'Prakash Gowda', 'prakash.gowda@farmorbit.in', '9876543222', '$2b$10$hashdemo13', 'Farmer'),
(14, 'Balwinder Sandhu', 'balwinder.sandhu@farmorbit.in', '9876543223', '$2b$10$hashdemo14', 'Farmer'),
(15, 'Dinesh Chauhan', 'dinesh.chauhan@farmorbit.in', '9876543224', '$2b$10$hashdemo15', 'Farmer'),
(16, 'Arjun Nair', 'arjun.nair@farmorbit.in', '9876543225', '$2b$10$hashdemo16', 'Farmer'),
(17, 'Santosh Mishra', 'santosh.mishra@farmorbit.in', '9876543226', '$2b$10$hashdemo17', 'Farmer'),
(18, 'Kuldeep Brar', 'kuldeep.brar@farmorbit.in', '9876543227', '$2b$10$hashdemo18', 'Farmer'),
(19, 'Neha Aggarwal', 'neha.aggarwal@farmorbit.in', '9876543228', '$2b$10$hashdemo19', 'Buyer'),
(20, 'Dr. Arvind Mehta', 'arvind.mehta@farmorbit.in', '9876543229', '$2b$10$hashdemo20', 'Agriculture Expert');

-- =========================================================
-- 2. FARMER PROFILES (18 records, linked 1:1 with Farmer users)
-- =========================================================
INSERT INTO farmer_profiles (user_id, village, district, state) VALUES
(1, 'Rampur', 'Bareilly', 'Uttar Pradesh'),
(2, 'Sanaur', 'Patiala', 'Punjab'),
(3, 'Jagraon', 'Ludhiana', 'Punjab'),
(4, 'Gondal', 'Rajkot', 'Gujarat'),
(5, 'Nissing', 'Karnal', 'Haryana'),
(6, 'Ajnala', 'Amritsar', 'Punjab'),
(7, 'Niphad', 'Nashik', 'Maharashtra'),
(8, 'Chomu', 'Jaipur', 'Rajasthan'),
(9, 'Mawana', 'Meerut', 'Uttar Pradesh'),
(10, 'Barwala', 'Hisar', 'Haryana'),
(11, 'Khammam', 'Khammam', 'Telangana'),
(12, 'Singur', 'Hooghly', 'West Bengal'),
(13, 'Kadur', 'Chikkamagaluru', 'Karnataka'),
(14, 'Banur', 'Rajpura', 'Punjab'),
(15, 'Sanwer', 'Indore', 'Madhya Pradesh'),
(16, 'Aluva', 'Ernakulam', 'Kerala'),
(17, 'Athagarh', 'Cuttack', 'Odisha'),
(18, 'Rampura Phul', 'Bathinda', 'Punjab');

-- =========================================================
-- 3. FARMS (18 records, linked to users)
-- =========================================================
INSERT INTO farms (farm_id, user_id, farm_name, region, state, district, area, area_unit, latitude, longitude) VALUES
(1, 1, 'Rampur North Plot', 'North India', 'Uttar Pradesh', 'Bareilly', 4.50, 'acre', 28.367000, 79.430400),
(2, 2, 'Sanaur Green Field', 'North India', 'Punjab', 'Patiala', 6.00, 'acre', 30.365000, 76.345000),
(3, 3, 'Sutlej Valley Farm', 'North India', 'Punjab', 'Ludhiana', 3.20, 'hectare', 30.945000, 75.815000),
(4, 4, 'Saurashtra Cotton Farm', 'West India', 'Gujarat', 'Rajkot', 8.50, 'acre', 22.355000, 70.755000),
(5, 5, 'Nissing Paddy Estate', 'North India', 'Haryana', 'Karnal', 5.00, 'acre', 29.735800, 76.963200),
(6, 6, 'Golden Harvest Plot', 'North India', 'Punjab', 'Amritsar', 2.50, 'hectare', 31.680000, 74.820000),
(7, 7, 'Godavari Onion Field', 'West India', 'Maharashtra', 'Nashik', 4.00, 'acre', 20.045000, 73.745000),
(8, 8, 'Aravalli Mustard Farm', 'North India', 'Rajasthan', 'Jaipur', 7.25, 'acre', 27.020000, 75.720000),
(9, 9, 'Ganga Cane Field', 'North India', 'Uttar Pradesh', 'Meerut', 3.00, 'hectare', 29.035000, 77.655000),
(10, 10, 'Hisar Dryland Plot', 'North India', 'Haryana', 'Hisar', 5.50, 'acre', 29.185000, 75.690000),
(11, 11, 'Deccan Chilli Farm', 'South India', 'Telangana', 'Khammam', 3.50, 'acre', 17.247300, 80.151400),
(12, 12, 'Hooghly Potato Field', 'East India', 'West Bengal', 'Hooghly', 2.00, 'acre', 22.940000, 88.285000),
(13, 13, 'Malnad Spice Estate', 'South India', 'Karnataka', 'Chikkamagaluru', 4.80, 'acre', 13.365000, 75.735000),
(14, 14, 'Rajpura Canal Farm', 'North India', 'Punjab', 'Rajpura', 6.50, 'acre', 30.510000, 76.565000),
(15, 15, 'Malwa Soybean Plot', 'Central India', 'Madhya Pradesh', 'Indore', 4.20, 'hectare', 22.785000, 75.805000),
(16, 16, 'Periyar Banana Farm', 'South India', 'Kerala', 'Ernakulam', 1.75, 'acre', 10.107600, 76.351600),
(17, 17, 'Mahanadi Rice Field', 'East India', 'Odisha', 'Cuttack', 3.80, 'acre', 20.510000, 85.835000),
(18, 18, 'Malwa Belt Cotton', 'North India', 'Punjab', 'Bathinda', 9.00, 'acre', 30.245000, 74.900000);

-- =========================================================
-- 4. CROPS (20 records, linked to users and farms)
-- =========================================================
INSERT INTO crops (crop_id, user_id, farm_id, crop_name, crop_type, field_location, planting_date, status) VALUES
(1, 1, 1, 'Wheat', 'Food grains', 'Rampur North Plot - Block A', '2026-11-05', 'Growing'),
(2, 2, 2, 'Wheat', 'Food grains', 'Sanaur East Sector', '2026-11-10', 'Growing'),
(3, 3, 3, 'Rice', 'Food grains', 'Sutlej Valley Plot 1', '2026-06-20', 'Harvested'),
(4, 4, 4, 'Cotton', 'Cash crops', 'Gondal Black Soil Block', '2026-05-18', 'Harvested'),
(5, 5, 5, 'Basmati Rice', 'Food grains', 'Nissing Canal Side', '2026-07-02', 'Harvested'),
(6, 6, 6, 'Wheat', 'Food grains', 'Ajnala Border Field', '2026-11-12', 'Growing'),
(7, 7, 7, 'Onion', 'Vegetables', 'Niphad Terrace 2', '2026-10-15', 'Growing'),
(8, 8, 8, 'Mustard', 'Oilseeds', 'Chomu Sandy Block', '2026-10-28', 'Growing'),
(9, 9, 9, 'Sugarcane', 'Cash crops', 'Mawana North Strip', '2026-03-10', 'Growing'),
(10, 10, 10, 'Bajra', 'Food grains', 'Barwala Dry Plot', '2026-07-08', 'Harvested'),
(11, 11, 11, 'Maize', 'Food grains', 'Khammam South Ridge', '2026-06-25', 'Harvested'),
(12, 12, 12, 'Potato', 'Vegetables', 'Singur Loam Plot', '2026-11-01', 'Growing'),
(13, 13, 13, 'Turmeric', 'Cash crops', 'Kadur Shade Block', '2026-05-28', 'Growing'),
(14, 14, 14, 'Wheat', 'Food grains', 'Banur Main Field', '2026-11-14', 'Growing'),
(15, 15, 15, 'Soybean', 'Oilseeds', 'Sanwer Black Block', '2026-06-30', 'Harvested'),
(16, 16, 16, 'Tomato', 'Vegetables', 'Aluva Riverbank Plot', '2026-10-20', 'Growing'),
(17, 17, 17, 'Rice', 'Food grains', 'Athagarh Delta Field', '2026-06-18', 'Harvested'),
(18, 18, 18, 'Cotton', 'Cash crops', 'Rampura West Plot', '2026-05-12', 'Harvested'),
(19, 1, 1, 'Mustard', 'Oilseeds', 'Rampur North Plot - Block B', '2026-10-25', 'Growing'),
(20, 2, 2, 'Potato', 'Vegetables', 'Sanaur West Corner', '2026-11-03', 'Growing');

-- =========================================================
-- 5. CROP CATALOG (18 records for Crop Recommendation)
-- =========================================================
INSERT INTO crop_catalog (catalog_id, crop_name, season, water_requirement, temperature_range, goal, duration_category, growing_days, description) VALUES
(1, 'Wheat', 'Rabi', 'Medium', '15-25', 'Food grains', 'Medium', '120-150 days', 'A major food crop commonly grown during the Rabi season.'),
(2, 'Rice', 'Kharif', 'High', 'Above 25', 'Food grains', 'Medium', '120-150 days', 'A staple Kharif grain crop that requires plenty of water.'),
(3, 'Maize', 'Kharif', 'Medium', '15-25', 'Food grains', 'Medium', '90-120 days', 'A versatile crop used for food, animal feed, and industry.'),
(4, 'Mustard', 'Rabi', 'Low', '15-25', 'Oilseeds', 'Short', '100-140 days', 'An important oilseed crop grown during the cooler season.'),
(5, 'Cotton', 'Kharif', 'Medium', 'Above 25', 'Cash crops', 'Long', '150-180 days', 'A major cash crop used by the textile industry.'),
(6, 'Potato', 'Rabi', 'Medium', '15-25', 'Vegetables', 'Short', '80-120 days', 'A popular vegetable crop that grows well in cool conditions.'),
(7, 'Tomato', 'Rabi', 'Medium', '15-25', 'Vegetables', 'Short', '70-100 days', 'A high-demand vegetable crop suited to mild climates.'),
(8, 'Onion', 'Rabi', 'Medium', '15-25', 'Vegetables', 'Medium', '110-140 days', 'A bulb vegetable crop requiring well-drained soil.'),
(9, 'Sugarcane', 'Kharif', 'High', 'Above 25', 'Cash crops', 'Long', '270-360 days', 'A long-duration cash crop grown for sugar and jaggery.'),
(10, 'Soybean', 'Kharif', 'Medium', 'Above 25', 'Oilseeds', 'Short', '90-110 days', 'A protein-rich oilseed crop widely grown in Central India.'),
(11, 'Groundnut', 'Kharif', 'Low', 'Above 25', 'Oilseeds', 'Medium', '105-130 days', 'A major oilseed crop suitable for sandy and loamy soils.'),
(12, 'Chickpea', 'Rabi', 'Low', '15-25', 'Food grains', 'Medium', '100-120 days', 'A drought-tolerant pulse crop grown in Rabi season.'),
(13, 'Bajra', 'Kharif', 'Low', 'Above 25', 'Food grains', 'Short', '75-95 days', 'A hardy pearl millet crop suitable for dry regions.'),
(14, 'Barley', 'Rabi', 'Low', 'Below 15', 'Food grains', 'Medium', '110-130 days', 'A cool-weather cereal crop tolerant to light salinity.'),
(15, 'Sunflower', 'Rabi', 'Medium', '15-25', 'Oilseeds', 'Short', '85-105 days', 'An oilseed crop grown for edible oil production.'),
(16, 'Green Gram', 'Kharif', 'Low', 'Above 25', 'Food grains', 'Short', '60-75 days', 'A short-duration pulse crop that improves soil nitrogen.'),
(17, 'Peas', 'Rabi', 'Medium', 'Below 15', 'Vegetables', 'Short', '65-85 days', 'A cool-season leguminous vegetable crop.'),
(18, 'Cabbage', 'Rabi', 'Medium', 'Below 15', 'Vegetables', 'Short', '75-100 days', 'A leafy vegetable crop suited to cool winter conditions.');

-- =========================================================
-- 6. SOIL TYPES (17 records)
-- =========================================================
INSERT INTO soil_types (soil_id, soil_name) VALUES
(1, 'Loamy'),
(2, 'Clayey'),
(3, 'Sandy'),
(4, 'Black'),
(5, 'Alluvial'),
(6, 'Red'),
(7, 'Laterite'),
(8, 'Sandy Loam'),
(9, 'Clay Loam'),
(10, 'Silt Loam'),
(11, 'Silty Clay'),
(12, 'Peaty'),
(13, 'Saline'),
(14, 'Alkaline'),
(15, 'Arid'),
(16, 'Mountain'),
(17, 'Chalky');

-- =========================================================
-- 7. CROP - SOIL MAPPING (24 records, M:N relationship)
-- =========================================================
INSERT INTO crop_soil_mapping (catalog_id, soil_id) VALUES
(1, 1), (1, 2), (1, 5),
(2, 2), (2, 1), (2, 5),
(3, 1), (3, 3), (3, 8),
(4, 1), (4, 3),
(5, 4), (5, 1),
(6, 1), (6, 8),
(7, 1), (7, 6),
(8, 1), (8, 8),
(9, 1), (9, 9),
(10, 4), (11, 3), (12, 1),
(13, 15), (14, 13), (15, 4),
(16, 1), (17, 16), (18, 10);

-- =========================================================
-- 8. LAND SIZES (17 records)
-- =========================================================
INSERT INTO land_sizes (land_id, land_label) VALUES
(1, 'Less than 1 acre'),
(2, '1-5 acres'),
(3, 'More than 5 acres'),
(4, '0.5-1 acre'),
(5, '1-2 acres'),
(6, '2-3 acres'),
(7, '3-5 acres'),
(8, '5-10 acres'),
(9, '10-15 acres'),
(10, '15-20 acres'),
(11, '20-30 acres'),
(12, '30-50 acres'),
(13, 'More than 50 acres'),
(14, 'Under 0.5 hectare'),
(15, '0.5-2 hectares'),
(16, '2-4 hectares'),
(17, 'More than 4 hectares');

-- =========================================================
-- 9. CROP - LAND SIZE MAPPING (24 records, M:N relationship)
-- =========================================================
INSERT INTO crop_land_mapping (catalog_id, land_id) VALUES
(1, 1), (1, 2), (1, 3),
(2, 2), (2, 3),
(3, 1), (3, 2), (3, 3),
(4, 1), (4, 2),
(5, 2), (5, 3),
(6, 1), (6, 2),
(7, 1), (7, 5),
(8, 2), (9, 3),
(10, 2), (11, 2),
(12, 6), (13, 7),
(14, 8), (15, 15),
(16, 4), (17, 14), (18, 16);

-- =========================================================
-- 10. MANDIS (18 records)
-- =========================================================
INSERT INTO mandis (mandi_id, market_name, district, state, latitude, longitude) VALUES
(1, 'Patiala Grain Market', 'Patiala', 'Punjab', 30.339800, 76.386900),
(2, 'Khanna Mandi', 'Ludhiana', 'Punjab', 30.705500, 76.222200),
(3, 'Amritsar Bhagtanwala Mandi', 'Amritsar', 'Punjab', 31.634000, 74.872300),
(4, 'Karnal Anaj Mandi', 'Karnal', 'Haryana', 29.685700, 76.990500),
(5, 'Hisar Grain Market', 'Hisar', 'Haryana', 29.149200, 75.721700),
(6, 'Lasalgaon Mandi', 'Nashik', 'Maharashtra', 20.145000, 74.239000),
(7, 'Gondal APMC', 'Rajkot', 'Gujarat', 21.961200, 70.792300),
(8, 'Muhana Mandi', 'Jaipur', 'Rajasthan', 26.826000, 75.744000),
(9, 'Meerut Naveen Mandi', 'Meerut', 'Uttar Pradesh', 28.984500, 77.706400),
(10, 'Bareilly Mandi Samiti', 'Bareilly', 'Uttar Pradesh', 28.367000, 79.430400),
(11, 'Dewas Road Mandi', 'Indore', 'Madhya Pradesh', 22.719600, 75.857700),
(12, 'Singur Krishi Bazaar', 'Hooghly', 'West Bengal', 22.811000, 88.234000),
(13, 'Cuttack Malgodown Mandi', 'Cuttack', 'Odisha', 20.462500, 85.882800),
(14, 'Erode Turmeric Market', 'Erode', 'Tamil Nadu', 11.341000, 77.717200),
(15, 'Chikkamagaluru APMC', 'Chikkamagaluru', 'Karnataka', 13.316100, 75.772000),
(16, 'Bathinda Grain Market', 'Bathinda', 'Punjab', 30.210000, 74.945500),
(17, 'Rajpura Anaj Mandi', 'Rajpura', 'Punjab', 30.484000, 76.593000),
(18, 'Khammam Agricultural Market', 'Khammam', 'Telangana', 17.247300, 80.151400);

-- =========================================================
-- 11. MANDI PRICES (20 records, linked to mandis)
-- =========================================================
INSERT INTO mandi_prices (price_id, mandi_id, commodity, min_price, max_price, modal_price, arrival_date) VALUES
(1, 1, 'Wheat', 2250.00, 2420.00, 2340.00, '2026-12-01'),
(2, 2, 'Wheat', 2280.00, 2450.00, 2375.00, '2026-12-01'),
(3, 3, 'Rice', 3100.00, 3550.00, 3320.00, '2026-12-01'),
(4, 4, 'Rice', 3200.00, 3680.00, 3450.00, '2026-12-01'),
(5, 5, 'Cotton', 6800.00, 7350.00, 7100.00, '2026-12-02'),
(6, 6, 'Onion', 1650.00, 2250.00, 1980.00, '2026-12-02'),
(7, 7, 'Cotton', 6900.00, 7480.00, 7220.00, '2026-12-02'),
(8, 8, 'Mustard', 5250.00, 5680.00, 5490.00, '2026-12-03'),
(9, 9, 'Potato', 1100.00, 1480.00, 1300.00, '2026-12-03'),
(10, 10, 'Wheat', 2230.00, 2390.00, 2310.00, '2026-12-03'),
(11, 11, 'Soybean', 4450.00, 4820.00, 4640.00, '2026-12-04'),
(12, 12, 'Potato', 1200.00, 1550.00, 1380.00, '2026-12-04'),
(13, 13, 'Rice', 2850.00, 3150.00, 3000.00, '2026-12-04'),
(14, 14, 'Turmeric', 12400.00, 14200.00, 13300.00, '2026-12-05'),
(15, 15, 'Maize', 2050.00, 2320.00, 2190.00, '2026-12-05'),
(16, 16, 'Cotton', 6850.00, 7390.00, 7150.00, '2026-12-05'),
(17, 17, 'Wheat', 2260.00, 2410.00, 2350.00, '2026-12-06'),
(18, 18, 'Maize', 2100.00, 2380.00, 2240.00, '2026-12-06'),
(19, 1, 'Mustard', 5300.00, 5700.00, 5510.00, '2026-12-06'),
(20, 6, 'Tomato', 1400.00, 1950.00, 1700.00, '2026-12-07');


show tables;
select * from crops;