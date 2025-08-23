-- Enhanced ArtisanAI Database Schema
-- SQLite database initialization with comprehensive tables and sample data

-- Artists table (Enhanced)
CREATE TABLE IF NOT EXISTS artists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    city TEXT,
    state TEXT,
    region TEXT,
    art_forms TEXT, -- JSON array of art forms
    bio TEXT,
    profile_image TEXT,
    verified BOOLEAN DEFAULT FALSE,
    total_earnings REAL DEFAULT 0,
    rating REAL DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    active_status BOOLEAN DEFAULT TRUE,
    featured BOOLEAN DEFAULT FALSE,
    social_media TEXT, -- JSON object with social links
    certification_level TEXT DEFAULT 'emerging', -- emerging, established, master
    years_experience INTEGER DEFAULT 0,
    awards TEXT, -- JSON array of awards
    exhibitions TEXT, -- JSON array of exhibitions
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Artworks table (Enhanced)
CREATE TABLE IF NOT EXISTS artworks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    artist_id INTEGER,
    title TEXT NOT NULL,
    description TEXT,
    art_form TEXT,
    sub_category TEXT, -- Specific type within art form
    image_path TEXT,
    image_urls TEXT, -- JSON array for multiple images
    ai_story TEXT,
    cultural_significance TEXT,
    base_price REAL,
    current_price REAL,
    discounted_price REAL,
    tags TEXT, -- JSON array
    dimensions TEXT,
    weight TEXT,
    materials TEXT,
    techniques TEXT, -- JSON array of techniques used
    creation_time_days INTEGER,
    difficulty_level TEXT, -- beginner, intermediate, advanced, master
    rarity_score INTEGER DEFAULT 1, -- 1-10 scale
    status TEXT DEFAULT 'available', -- available, sold, reserved, discontinued
    featured BOOLEAN DEFAULT FALSE,
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0,
    inquiries INTEGER DEFAULT 0,
    region TEXT, -- Where artwork was created
    historical_period TEXT,
    color_palette TEXT, -- JSON array of dominant colors
    style_influences TEXT, -- JSON array
    care_instructions TEXT,
    shipping_info TEXT, -- JSON object
    authenticity_certificate BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (artist_id) REFERENCES artists (id)
);

-- Market analytics table (Enhanced)
CREATE TABLE IF NOT EXISTS market_analytics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    art_form TEXT,
    sub_category TEXT,
    region TEXT,
    average_price REAL,
    median_price REAL,
    price_trend TEXT, -- rising, stable, declining
    demand_score REAL, -- 0-1 scale
    supply_score REAL, -- 0-1 scale
    seasonal_factor REAL,
    competition_level TEXT, -- low, medium, high, very_high
    trending_keywords TEXT, -- JSON array
    search_volume INTEGER DEFAULT 0,
    conversion_rate REAL DEFAULT 0,
    customer_satisfaction REAL DEFAULT 0,
    return_rate REAL DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cultural events calendar (Enhanced)
CREATE TABLE IF NOT EXISTS cultural_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_name TEXT,
    event_type TEXT, -- festival, exhibition, fair, workshop
    start_date DATE,
    end_date DATE,
    region TEXT,
    state TEXT,
    city TEXT,
    relevant_art_forms TEXT, -- JSON array
    target_audience TEXT, -- JSON array
    demand_multiplier REAL DEFAULT 1.0,
    marketing_boost REAL DEFAULT 1.0,
    description TEXT,
    significance_level INTEGER DEFAULT 1, -- 1-5 scale
    commercial_impact TEXT, -- low, medium, high
    tourist_influx BOOLEAN DEFAULT FALSE,
    online_presence BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User interactions (Enhanced for ML learning)
CREATE TABLE IF NOT EXISTS user_interactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT, -- Track user sessions
    user_ip TEXT,
    user_agent TEXT,
    artwork_id INTEGER,
    artist_id INTEGER,
    interaction_type TEXT, -- view, like, share, purchase_inquiry, cart_add, cart_remove, checkout_start, purchase_complete
    interaction_duration INTEGER DEFAULT 0, -- seconds spent
    source_page TEXT, -- where user came from
    device_type TEXT, -- mobile, tablet, desktop
    location_data TEXT, -- JSON with geo data
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (artwork_id) REFERENCES artworks (id),
    FOREIGN KEY (artist_id) REFERENCES artists (id)
);

-- Sales transactions (Enhanced)
CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    transaction_id TEXT UNIQUE, -- External payment gateway ID
    artwork_id INTEGER,
    artist_id INTEGER,
    buyer_email TEXT,
    buyer_name TEXT,
    buyer_phone TEXT,
    shipping_address TEXT, -- JSON object
    sale_price REAL,
    original_price REAL,
    discount_amount REAL DEFAULT 0,
    artist_earnings REAL,
    platform_fee REAL,
    payment_gateway_fee REAL,
    shipping_cost REAL DEFAULT 0,
    tax_amount REAL DEFAULT 0,
    total_amount REAL,
    currency TEXT DEFAULT 'INR',
    payment_method TEXT, -- card, upi, wallet, cod
    payment_status TEXT, -- pending, processing, completed, failed, refunded
    shipping_status TEXT, -- pending, packed, shipped, delivered, returned
    delivery_date DATE,
    customer_rating INTEGER, -- 1-5 stars
    customer_review TEXT,
    return_requested BOOLEAN DEFAULT FALSE,
    return_reason TEXT,
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (artwork_id) REFERENCES artworks (id),
    FOREIGN KEY (artist_id) REFERENCES artists (id)
);

-- Reviews and ratings table
CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    artwork_id INTEGER,
    artist_id INTEGER,
    reviewer_name TEXT,
    reviewer_email TEXT,
    rating INTEGER, -- 1-5 stars
    title TEXT,
    review_text TEXT,
    verified_purchase BOOLEAN DEFAULT FALSE,
    helpful_votes INTEGER DEFAULT 0,
    reported_count INTEGER DEFAULT 0,
    status TEXT DEFAULT 'published', -- published, moderated, removed
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (artwork_id) REFERENCES artworks (id),
    FOREIGN KEY (artist_id) REFERENCES artists (id)
);

-- Wishlist/Favorites table
CREATE TABLE IF NOT EXISTS wishlists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_email TEXT,
    artwork_id INTEGER,
    artist_id INTEGER,
    notes TEXT,
    price_alert_enabled BOOLEAN DEFAULT FALSE,
    target_price REAL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (artwork_id) REFERENCES artworks (id),
    FOREIGN KEY (artist_id) REFERENCES artists (id)
);

-- Newsletter subscriptions
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    name TEXT,
    interests TEXT, -- JSON array of art forms
    preferred_regions TEXT, -- JSON array
    frequency TEXT DEFAULT 'weekly', -- daily, weekly, monthly
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_sent TIMESTAMP,
    active BOOLEAN DEFAULT TRUE
);

-- System configurations
CREATE TABLE IF NOT EXISTS system_config (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    config_key TEXT UNIQUE,
    config_value TEXT,
    description TEXT,
    category TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ================================================
-- SAMPLE DATA INSERTION
-- ================================================

-- Insert comprehensive cultural events
INSERT OR IGNORE INTO cultural_events (event_name, event_type, start_date, end_date, region, state, relevant_art_forms, demand_multiplier, marketing_boost, description, significance_level) VALUES
('Diwali Festival', 'festival', '2025-11-01', '2025-11-05', 'Pan-India', 'All', '["painting", "pottery", "jewelry", "metalwork", "textile"]', 1.8, 1.5, 'Festival of Lights - highest demand for traditional artworks', 5),
('Holi Celebration', 'festival', '2025-03-14', '2025-03-14', 'North India', 'Multiple', '["painting", "textile", "pottery"]', 1.4, 1.3, 'Festival of Colors celebrating spring', 4),
('Navratri Festival', 'festival', '2025-10-15', '2025-10-23', 'Western India', 'Gujarat', '["textile", "jewelry", "sculpture", "embroidery"]', 1.6, 1.4, 'Nine nights of dance and devotion', 5),
('Durga Puja', 'festival', '2025-10-20', '2025-10-24', 'Eastern India', 'West Bengal', '["sculpture", "painting", "metalwork"]', 1.7, 1.6, 'Major festival celebrating Goddess Durga', 5),
('Christmas Season', 'festival', '2025-12-20', '2025-12-31', 'Pan-India', 'All', '["painting", "jewelry", "textile", "pottery"]', 1.3, 1.2, 'Christmas and New Year celebrations', 3),
('Ganesh Chaturthi', 'festival', '2025-08-29', '2025-09-07', 'Western India', 'Maharashtra', '["sculpture", "painting", "pottery"]', 1.5, 1.4, 'Elephant-headed god festival', 4),
('Onam Festival', 'festival', '2025-08-31', '2025-09-06', 'South India', 'Kerala', '["textile", "painting", "jewelry", "woodwork"]', 1.4, 1.3, 'Harvest festival of Kerala', 4),
('Karva Chauth', 'festival', '2025-11-01', '2025-11-01', 'North India', 'Multiple', '["pottery", "jewelry", "painting"]', 1.6, 1.5, 'Festival for married women', 3),
('Baisakhi', 'festival', '2025-04-13', '2025-04-13', 'North India', 'Punjab', '["textile", "jewelry", "painting"]', 1.3, 1.2, 'Harvest festival and Sikh New Year', 3),
('India Art Fair', 'exhibition', '2025-02-01', '2025-02-04', 'Pan-India', 'Delhi', '["painting", "sculpture", "textile", "pottery", "jewelry"]', 1.4, 1.8, 'Premier contemporary art fair', 4);

-- Insert comprehensive market analytics
INSERT OR IGNORE INTO market_analytics (art_form, sub_category, region, average_price, median_price, price_trend, demand_score, supply_score, seasonal_factor, competition_level, trending_keywords, search_volume) VALUES
('painting', 'madhubani', 'Bihar', 3200, 2800, 'rising', 0.85, 0.6, 1.25, 'medium', '["traditional", "folk art", "bihar heritage", "natural colors"]', 1200),
('painting', 'warli', 'Maharashtra', 2800, 2500, 'stable', 0.9, 0.7, 1.15, 'high', '["tribal art", "warli painting", "maharashtra", "black and white"]', 1500),
('painting', 'pattachitra', 'Odisha', 3500, 3200, 'rising', 0.8, 0.5, 1.18, 'medium', '["pattachitra", "odisha art", "mythological", "natural pigments"]', 800),
('textile', 'embroidery', 'Rajasthan', 2400, 2200, 'rising', 0.88, 0.65, 1.22, 'high', '["rajasthani embroidery", "mirror work", "colorful textile"]', 2000),
('textile', 'weaving', 'West Bengal', 2800, 2600, 'stable', 0.82, 0.7, 1.15, 'medium', '["handloom", "bengal weaving", "traditional patterns"]', 900),
('pottery', 'blue pottery', 'Rajasthan', 2200, 2000, 'rising', 0.75, 0.6, 1.15, 'low', '["blue pottery", "rajasthani crafts", "ceramic art"]', 600),
('pottery', 'terracotta', 'West Bengal', 1800, 1600, 'stable', 0.7, 0.8, 1.12, 'medium', '["terracotta", "clay art", "traditional pottery"]', 500),
('sculpture', 'dhokra', 'Chhattisgarh', 4200, 4000, 'rising', 0.78, 0.4, 1.25, 'low', '["dhokra art", "tribal sculpture", "metal casting"]', 400),
('sculpture', 'stone carving', 'Rajasthan', 4500, 4200, 'stable', 0.72, 0.5, 1.18, 'medium', '["stone carving", "rajasthani sculpture", "architectural art"]', 350),
('jewelry', 'kundan', 'Rajasthan', 3800, 3500, 'rising', 0.92, 0.3, 1.35, 'high', '["kundan jewelry", "traditional indian jewelry", "rajasthani kundan"]', 2500),
('jewelry', 'temple jewelry', 'Tamil Nadu', 4200, 4000, 'rising', 0.88, 0.4, 1.28, 'medium', '["temple jewelry", "south indian jewelry", "traditional gold"]', 1800),
('metalwork', 'brass craft', 'Uttar Pradesh', 3600, 3400, 'stable', 0.76, 0.6, 1.22, 'medium', '["brass craft", "moradabad brass", "metal art"]', 700),
('woodwork', 'sandalwood carving', 'Karnataka', 5000, 4800, 'rising', 0.82, 0.3, 1.20, 'low', '["sandalwood carving", "karnataka woodwork", "aromatic wood"]', 450);

-- Insert sample artists with comprehensive data
INSERT OR IGNORE INTO artists (name, email, phone, city, state, region, art_forms, bio, verified, total_earnings, rating, review_count, years_experience, certification_level, awards, exhibitions) VALUES
('Bhuri Bai', 'bhuribai.pithora@artisan.ai', '+91-9876543210', 'Pitol', 'Madhya Pradesh', 'Central India', 
'["Pithora Painting", "Bhil Art", "Traditional Wall Art"]', 
'Padma Shri recipient Bhuri Bai is a pioneering Bhil artist who transformed traditional floor paintings into canvas art. She has brought tribal art to international recognition and trained hundreds of women artists.',
1, 285000, 4.8, 156, 35, 'master',
'["Padma Shri Award (2021)", "National Award for Master Craftsperson (2018)", "Rajasthan Lalit Kala Academy Award"]',
'["Venice Biennale 2019", "Centre Pompidou Paris", "India Art Fair Delhi"]'),

('Jivya Soma Mashe', 'jivya.mashe@warliart.in', '+91-9876543211', 'Thane', 'Maharashtra', 'Western India',
'["Warli Painting", "Tribal Art", "Traditional Wall Painting"]',
'Legendary Padma Shri artist and father of modern Warli painting. His work has been exhibited internationally and he dedicated his life to preserving Warli traditions while making them accessible to the modern world.',
1, 420000, 4.9, 203, 50, 'master',
'["Padma Shri Award (2011)", "Prince Claus Award Netherlands", "Maharashtra State Award"]',
'["British Museum London", "NGMA New Delhi", "Tribal Art Festival"]'),

('Mahasundari Devi', 'mahasundari.madhubani@bihar.gov.in', '+91-9876543212', 'Madhubani', 'Bihar', 'Eastern India',
'["Madhubani Painting", "Mithila Art", "Traditional Folk Art"]',
'Master Madhubani painter preserving authentic Kohbar and Bharni styles. Third-generation artist who has trained over 500 women and is a living repository of Mithila cultural traditions.',
1, 195000, 4.7, 128, 42, 'master',
'["National Master Craftsperson Award", "Bihar State Award", "UNESCO Cultural Heritage Advocate"]',
'["National Museum Delhi", "International Folk Art Fair Santa Fe", "India International Centre"]'),

('Ravi Shankar Pottery', 'ravi.pottery@rajasthan.in', '+91-9876543213', 'Jaipur', 'Rajasthan', 'Western India',
'["Blue Pottery", "Ceramic Art", "Traditional Pottery"]',
'Master potter specializing in the ancient art of blue pottery. His family has been practicing this Persian-influenced craft for six generations, creating stunning glazed ceramics.',
1, 145000, 4.6, 89, 28, 'established',
'["Rajasthan State Craft Award", "India Craft Excellence Award"]',
'["Delhi Craft Fair", "Jaipur Heritage Festival", "Mumbai Art Expo"]'),

('Lakshmi Textiles', 'lakshmi.weaving@bengal.co.in', '+91-9876543214', 'Shantiniketan', 'West Bengal', 'Eastern India',
'["Handloom Weaving", "Traditional Textiles", "Embroidery"]',
'Skilled weaver from the artistic town of Shantiniketan, creating beautiful handloom textiles with traditional Bengali patterns and contemporary designs.',
0, 89000, 4.5, 67, 18, 'established',
'["Bengal Handloom Excellence Award"]',
'["Kolkata Craft Fair", "Bengal Handloom Expo"]'),

('Arjun Metal Crafts', 'arjun.dhokra@tribal.art', '+91-9876543215', 'Bastar', 'Chhattisgarh', 'Central India',
'["Dhokra Art", "Metal Casting", "Tribal Sculpture"]',
'Tribal artist specializing in the ancient lost-wax casting technique of Dhokra. His sculptures represent the rich cultural heritage of Bastar region.',
0, 112000, 4.4, 45, 22, 'established',
'["Tribal Art Excellence Award"]',
'["Delhi Tribal Art Festival", "Mumbai Heritage Show"]');

-- Insert sample artworks with comprehensive data
INSERT OR IGNORE INTO artworks (artist_id, title, description, art_form, sub_category, image_path, ai_story, cultural_significance, base_price, current_price, tags, dimensions, materials, techniques, creation_time_days, difficulty_level, rarity_score, region, color_palette, style_influences, care_instructions) VALUES
(1, 'Sacred Pithora Horse Ceremony', 'Magnificent Pithora painting depicting the sacred horse ceremony with intricate tribal motifs and spiritual symbols', 'painting', 'pithora', 'https://images.unsplash.com/photo-1578662015882-20c1b98da17b?w=400&h=300&fit=crop&q=80',
'This sacred Pithora painting by Padma Shri Bhuri Bai captures the essence of Bhil spirituality, where each horse represents ancestral souls painted during harvest ceremonies to invoke prosperity and protection.',
'Pithora paintings are created during harvest festivals to invoke blessings from Pithora Baba, the divine horseman who protects the village and ensures good fortune.',
15000, 15000, '["Traditional", "Tribal Art", "Spiritual", "Harvest Festival", "Bhil Heritage"]',
'24x18 inches', 'Natural pigments on canvas', '["Traditional brush painting", "Natural color preparation", "Ritualistic creation"]',
14, 'master', 9, 'Madhya Pradesh', '["Red", "Yellow", "Black", "White", "Brown"]', '["Bhil tribal traditions", "Ceremonial art", "Spiritual symbolism"]',
'Avoid direct sunlight, clean with soft dry cloth, maintain humidity below 60%'),

(2, 'Warli Village Celebration', 'Traditional Warli painting showcasing harvest festival with dancing figures around the sacred tree of life', 'painting', 'warli', 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&q=80',
'Created by legendary Warli master, this painting celebrates the eternal harmony between humans and nature, depicting the cyclical dance of life that has continued for over 2,500 years.',
'Warli art represents the 2,500-year-old tradition of wall painting by the Warli tribe, celebrating the relationship between humans, nature, and the divine.',
25000, 25000, '["Traditional", "Tribal Art", "Village Life", "Nature Harmony", "Maharashtra Heritage"]',
'30x24 inches', 'Rice paste and white pigment on mud base', '["Traditional finger painting", "Geometric pattern creation", "Natural surface preparation"]',
21, 'master', 10, 'Maharashtra', '["White", "Brown", "Black"]', '["Warli tribal culture", "Geometric abstraction", "Nature worship"]',
'Handle with extreme care, avoid moisture, display in controlled environment'),

(3, 'Madhubani Fish Wedding Procession', 'Elaborate Madhubani painting depicting the mythical fish marriage ceremony with intricate geometric patterns and traditional motifs', 'painting', 'madhubani', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
'Master artist Mahasundari Devi presents this intricate Madhubani masterpiece featuring the mythical fish wedding, symbolizing fertility and the eternal cycle of life in Mithila tradition.',
'Fish weddings in Madhubani art symbolize fertility, prosperity, and the continuation of life cycles, often painted during marriage ceremonies to bless the couple.',
18000, 18000, '["Traditional", "Mithila Art", "Wedding Art", "Fertility Symbol", "Bihar Heritage"]',
'20x16 inches', 'Natural dyes on handmade paper', '["Fine brush work", "Natural pigment preparation", "Traditional pattern making"]',
18, 'master', 8, 'Bihar', '["Red", "Green", "Yellow", "Blue", "Black"]', '["Mithila cultural traditions", "Hindu mythology", "Marriage rituals"]',
'Keep away from moisture, frame under glass, avoid direct sunlight'),

(4, 'Royal Blue Pottery Vase', 'Exquisite blue pottery vase featuring traditional Rajasthani motifs and Persian-influenced glazing technique', 'pottery', 'blue pottery', 'https://images.unsplash.com/photo-1578662015882-20c1b98da17b?w=400&h=300&fit=crop&q=80',
'This stunning blue pottery vase showcases the royal craftsmanship of Rajasthan, where Persian techniques merged with Indian artistry to create this distinctive azure art form.',
'Blue pottery represents the Persian influence on Rajasthani craftsmanship, traditionally used in royal courts and representing luxury and refinement.',
8500, 8500, '["Traditional", "Royal Crafts", "Persian Influence", "Functional Art", "Rajasthan Heritage"]',
'12x8 inches', 'Quartz stone powder, glass, and fuller earth with cobalt blue glaze', '["Wheel throwing", "Hand painting", "High-temperature glazing"]',
7, 'established', 6, 'Rajasthan', '["Blue", "White", "Turquoise"]', '["Persian ceramic art", "Mughal decorative style", "Rajasthani motifs"]',
'Clean with damp cloth, avoid harsh chemicals, suitable for decorative use');

-- Insert system configurations
INSERT OR IGNORE INTO system_config (config_key, config_value, description, category) VALUES
('platform_fee_percentage', '10', 'Platform commission percentage on sales', 'pricing'),
('min_artwork_price', '500', 'Minimum artwork price in INR', 'pricing'),
('max_artwork_price', '500000', 'Maximum artwork price in INR', 'pricing'),
('featured_artist_fee', '5000', 'Monthly fee for featured artist placement', 'pricing'),
('shipping_base_cost', '200', 'Base shipping cost within India', 'shipping'),
('free_shipping_threshold', '5000', 'Free shipping for orders above this amount', 'shipping'),
('ai_story_max_words', '200', 'Maximum words for AI-generated stories', 'content'),
('max_images_per_artwork', '5', 'Maximum images allowed per artwork', 'content'),
('review_moderation', 'true', 'Enable review moderation before publishing', 'moderation'),
('auto_approve_verified_artists', 'true', 'Auto-approve artworks from verified artists', 'moderation');

-- Insert sample newsletter subscriptions
INSERT OR IGNORE INTO newsletter_subscriptions (email, name, interests, preferred_regions) VALUES
('collector1@artlover.com', 'Art Collector', '["painting", "sculpture"]', '["Rajasthan", "Gujarat"]'),
('gallery@mumbai.in', 'Mumbai Gallery', '["painting", "textile", "pottery"]', '["Maharashtra", "Goa"]'),
('heritage@bangalore.org', 'Heritage Foundation', '["traditional", "tribal art"]', '["Karnataka", "Tamil Nadu"]');

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_artworks_artist_id ON artworks(artist_id);
CREATE INDEX IF NOT EXISTS idx_artworks_art_form ON artworks(art_form);
CREATE INDEX IF NOT EXISTS idx_artworks_region ON artworks(region);
CREATE INDEX IF NOT EXISTS idx_artworks_status ON artworks(status);
CREATE INDEX IF NOT EXISTS idx_artworks_featured ON artworks(featured);
CREATE INDEX IF NOT EXISTS idx_artworks_price ON artworks(current_price);
CREATE INDEX IF NOT EXISTS idx_transactions_artwork_id ON transactions(artwork_id);
CREATE INDEX IF NOT EXISTS idx_transactions_artist_id ON transactions(artist_id);
CREATE INDEX IF NOT EXISTS idx_user_interactions_artwork_id ON user_interactions(artwork_id);
CREATE INDEX IF NOT EXISTS idx_user_interactions_type ON user_interactions(interaction_type);
CREATE INDEX IF NOT EXISTS idx_cultural_events_date ON cultural_events(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_reviews_artwork_id ON reviews(artwork_id);
CREATE INDEX IF NOT EXISTS idx_reviews_artist_id ON reviews(artist_id);

-- Create triggers for automatic updates
CREATE TRIGGER IF NOT EXISTS update_artwork_timestamp 
AFTER UPDATE ON artworks
FOR EACH ROW
BEGIN
    UPDATE artworks SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

CREATE TRIGGER IF NOT EXISTS update_artist_timestamp 
AFTER UPDATE ON artists
FOR EACH ROW
BEGIN
    UPDATE artists SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

-- Create trigger to update artist earnings after successful transaction
CREATE TRIGGER IF NOT EXISTS update_artist_earnings 
AFTER UPDATE ON transactions
FOR EACH ROW
WHEN NEW.payment_status = 'completed' AND OLD.payment_status != 'completed'
BEGIN
    UPDATE artists 
    SET total_earnings = total_earnings + NEW.artist_earnings 
    WHERE id = NEW.artist_id;
END;

-- Create trigger to update artwork views
CREATE TRIGGER IF NOT EXISTS update_artwork_views 
AFTER INSERT ON user_interactions
FOR EACH ROW
WHEN NEW.interaction_type = 'view'
BEGIN
    UPDATE artworks 
    SET views = views + 1 
    WHERE id = NEW.artwork_id;
END;

-- Create trigger to update artwork likes
CREATE TRIGGER IF NOT EXISTS update_artwork_likes 
AFTER INSERT ON user_interactions
FOR EACH ROW
WHEN NEW.interaction_type = 'like'
BEGIN
    UPDATE artworks 
    SET likes = likes + 1 
    WHERE id = NEW.artwork_id;
END;

-- View for popular artworks
CREATE VIEW IF NOT EXISTS popular_artworks AS
SELECT 
    a.*,
    ar.name as artist_name,
    ar.verified as artist_verified,
    (a.views * 0.3 + a.likes * 0.5 + a.shares * 0.2) as popularity_score
FROM artworks a
JOIN artists ar ON a.artist_id = ar.id
WHERE a.status = 'available'
ORDER BY popularity_score DESC;

-- View for featured content
CREATE VIEW IF NOT EXISTS featured_content AS
SELECT 
    'artwork' as content_type,
    a.id,
    a.title,
    a.image_path,
    a.current_price,
    ar.name as creator_name,
    a.created_at
FROM artworks a
JOIN artists ar ON a.artist_id = ar.id
WHERE a.featured = 1 AND a.status = 'available'
UNION ALL
SELECT 
    'artist' as content_type,
    ar.id,
    ar.name as title,
    ar.profile_image as image_path,
    ar.total_earnings as current_price,
    ar.region as creator_name,
    ar.created_at
FROM artists ar
WHERE ar.featured = 1 AND ar.active_status = 1
ORDER BY created_at DESC;

-- View for market insights
CREATE VIEW IF NOT EXISTS market_insights AS
SELECT 
    ma.art_form,
    ma.region,
    ma.average_price,
    ma.demand_score,
    ma.competition_level,
    COUNT(a.id) as available_artworks,
    AVG(a.current_price) as current_avg_price,
    AVG(a.views) as avg_views
FROM market_analytics ma
LEFT JOIN artworks a ON ma.art_form = a.art_form AND ma.region = a.region
WHERE a.status = 'available' OR a.status IS NULL
GROUP BY ma.art_form, ma.region;

PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA cache_size = 10000;
PRAGMA temp_store = memory;

-- Success message
SELECT 'ArtisanAI Database initialized successfully with comprehensive schema and sample data!' as status;