-- PMTISK E-shop Database Schema for Supabase
-- Run this in Supabase SQL Editor to set up your database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  short_description VARCHAR(500),
  price_base DECIMAL(10,2) NOT NULL,
  specifications JSONB,
  images JSONB DEFAULT '[]',
  meta_title VARCHAR(255),
  meta_description TEXT,
  meta_keywords TEXT,
  sku VARCHAR(100) UNIQUE,
  stock INT DEFAULT 0,
  seo_h1 VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  phone VARCHAR(20),
  avatar_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Addresses Table
CREATE TABLE IF NOT EXISTS user_addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  street_address VARCHAR(255),
  postal_code VARCHAR(20),
  city VARCHAR(100),
  country VARCHAR(100) DEFAULT 'CZ',
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20),
  items JSONB NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  tax DECIMAL(10,2) NOT NULL,
  shipping_cost DECIMAL(10,2) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  payment_status VARCHAR(50) DEFAULT 'pending',
  shipping_method VARCHAR(100),
  shipping_address JSONB NOT NULL,
  tracking_number VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  quantity INT NOT NULL,
  price_per_unit DECIMAL(10,2) NOT NULL,
  options JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product ON order_items(product_id);
CREATE INDEX IF NOT EXISTS idx_user_addresses_user ON user_addresses(user_id);

-- Create triggers for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_products_updated_at
BEFORE UPDATE ON products
FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_orders_updated_at
BEFORE UPDATE ON orders
FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Insert sample categories
INSERT INTO categories (name, slug, description) VALUES
('Fotografie', 'fotografie', 'Profesionální tisk fotografií různých formátů'),
('Běžný tisk', 'bezný-tisk', 'Standardní tisk dokumentů a materiálů'),
('Obchodní materiály', 'obchodní-materiály', 'Vizitky, letáky a marketingové materiály'),
('Velkoformátový tisk', 'velkoformatovy-tisk', 'Plakáty, bannery a velkoformátové tiskoviny')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO products (
  category_id, 
  name, 
  slug, 
  description, 
  short_description, 
  price_base, 
  specifications, 
  images, 
  meta_title, 
  meta_description, 
  sku, 
  stock, 
  seo_h1
) VALUES
-- Fotografie
('(SELECT id FROM categories WHERE slug = ''fotografie'')', 
'Fotografie A4', 
'fotografie-a4', 
'Vysokokvalitní tisk fotografií na prémiový lesklý papír formátu A4 (210×297 mm).', 
'Fotografie A4 - profesionální tisk', 
48.00, 
'{"paper_types": ["Lesklý", "Matrový"], "formats": ["A4"], "grammage": ["200 g/m²", "250 g/m²"], "lamination": true}', 
'["/placeholder.svg?height=300&width=300"]', 
'Fotografie A4 - profesionální tisk v Brně', 
'Profesionální tisk fotografií formátu A4 na kvalitní papír. Rychlé dodání v Brně.', 
'FOTO-A4', 
100, 
'Fotografie A4 - profesionální tisk v Brně'
),

('(SELECT id FROM categories WHERE slug = ''fotografie'')', 
'Fotografie A3', 
'fotografie-a3', 
'Vysokokvalitní tisk fotografií na prémiový lesklý papír formátu A3 (297×420 mm).', 
'Fotografie A3 - profesionální tisk', 
100.00, 
'{"paper_types": ["Lesklý", "Matrový"], "formats": ["A3"], "grammage": ["200 g/m²", "250 g/m²"], "lamination": true}', 
'["/placeholder.svg?height=300&width=300"]', 
'Fotografie A3 - profesionální tisk v Brně', 
'Profesionální tisk fotografií formátu A3 na kvalitní papír. Rychlé dodání v Brně.', 
'FOTO-A3', 
100, 
'Fotografie A3 - profesionální tisk v Brně'
),

-- Běžný tisk
('(SELECT id FROM categories WHERE slug = ''bezný-tisk'')', 
'Barevný tisk A4', 
'barevný-tisk-a4', 
'Standardní barevný tisk dokumentů formátu A4 na kvalitní papír.', 
'Barevný tisk A4', 
8.40, 
'{"paper_types": ["Standard"], "formats": ["A4"], "grammage": ["80 g/m²"], "double_sided": true}', 
'["/placeholder.svg?height=300&width=300"]', 
'Barevný tisk A4 - rychlý tisk dokumentů', 
'Barevný tisk dokumentů formátu A4. Rychlé zpracování a dodání.', 
'TISK-A4-COLOR', 
100, 
'Barevný tisk A4'
),

-- Obchodní materiály
('(SELECT id FROM categories WHERE slug = ''obchodní-materiály'')', 
'Vizitky oboustranné', 
'vizitky-oboustranné', 
'Profesionální oboustranné vizitky na kvalitním kartonu s možností laminace.', 
'Vizitky oboustranné - profesionální tisk', 
4.84, 
'{"paper_types": ["Karton 300g"], "formats": ["85×55 mm"], "lamination": true, "double_sided": true}', 
'["/placeholder.svg?height=300&width=300"]', 
'Vizitky oboustranné - profesionální tisk v Brně', 
'Profesionální tisk oboustranných vizitek na kvalitním kartonu. Rychlé dodání.', 
'VIZITKY-OBOU', 
100, 
'Vizitky oboustranné - profesionální tisk'
)
ON CONFLICT (slug) DO NOTHING;