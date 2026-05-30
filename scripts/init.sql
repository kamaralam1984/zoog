-- Zoogel Database Initialization
-- Auto-runs when PostgreSQL container starts for the first time

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- For fuzzy text search

-- Enum types
CREATE TYPE user_role AS ENUM ('user', 'admin', 'business');

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  avatar VARCHAR(500),
  role user_role DEFAULT 'user',
  password VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  is_verified BOOLEAN DEFAULT false,
  refresh_token TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Businesses table
CREATE TABLE IF NOT EXISTS businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  industry VARCHAR(100),
  location VARCHAR(255),
  website VARCHAR(500),
  email VARCHAR(255),
  phone VARCHAR(50),
  rating DECIMAL(3,1),
  employees VARCHAR(50),
  founded INTEGER,
  is_verified BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Startups table
CREATE TABLE IF NOT EXISTS startups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  sector VARCHAR(100),
  stage VARCHAR(50),
  funding VARCHAR(50),
  location VARCHAR(255),
  website VARCHAR(500),
  founded INTEGER,
  team_size INTEGER,
  is_verified BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Software table
CREATE TABLE IF NOT EXISTS software (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  type VARCHAR(50),
  rating DECIMAL(3,1),
  downloads VARCHAR(50),
  website VARCHAR(500),
  github VARCHAR(500),
  is_verified BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for fast search
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_businesses_name ON businesses USING gin(name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_businesses_industry ON businesses(industry);
CREATE INDEX IF NOT EXISTS idx_startups_name ON startups USING gin(name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_startups_sector ON startups(sector);
CREATE INDEX IF NOT EXISTS idx_software_name ON software USING gin(name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_software_category ON software(category);

-- Seed: Sample businesses
INSERT INTO businesses (name, description, industry, location, rating, employees, founded, is_verified) VALUES
  ('TechVision India', 'AI-powered enterprise automation platform', 'Technology', 'Bangalore, India', 4.8, '5,000+', 2015, true),
  ('FinanceFlow Solutions', 'Next-gen payment infrastructure', 'Finance', 'Mumbai, India', 4.6, '2,000+', 2012, true),
  ('HealthCare Plus', 'AI diagnostics for healthcare', 'Healthcare', 'Delhi, India', 4.9, '10,000+', 2008, true),
  ('ShopKart Global', 'E-commerce marketplace', 'E-Commerce', 'Hyderabad, India', 4.5, '8,000+', 2016, false),
  ('BuildTech Industries', 'Manufacturing automation', 'Manufacturing', 'Pune, India', 4.4, '15,000+', 2005, false)
ON CONFLICT DO NOTHING;

-- Seed: Sample startups
INSERT INTO startups (name, description, sector, stage, funding, location, founded, team_size, is_verified) VALUES
  ('AetherAI', 'AI-powered enterprise automation', 'AI/ML', 'Series B', '$45M', 'Bangalore', 2021, 120, true),
  ('PayZen', 'Next-gen payment infrastructure', 'FinTech', 'Series A', '$18M', 'Mumbai', 2022, 65, true),
  ('MedAI Health', 'AI diagnostics for rural healthcare', 'HealthTech', 'Seed', '$5M', 'Chennai', 2023, 30, false),
  ('LearnVault', 'Personalized AI learning paths', 'EdTech', 'Series A', '$22M', 'Hyderabad', 2020, 90, false),
  ('SolarGrid', 'Distributed solar energy management', 'CleanTech', 'Series B', '$60M', 'Pune', 2019, 200, true),
  ('CloudNova', 'Enterprise cloud infrastructure', 'SaaS', 'Series C+', '$120M', 'Delhi', 2018, 450, false)
ON CONFLICT DO NOTHING;

-- Seed: Sample software
INSERT INTO software (name, description, category, type, rating, downloads, website, is_verified) VALUES
  ('CodeForge', 'Next-gen code editor with AI assistance', 'Developer Tools', 'Open Source', 4.9, '2.4M', 'https://codeforge.dev', true),
  ('DesignStudio Pro', 'Professional UI/UX design tool', 'Design', 'Freemium', 4.8, '1.8M', 'https://designstudio.pro', true),
  ('TaskFlow AI', 'AI-powered project management', 'Productivity', 'SaaS', 4.7, '3.1M', 'https://taskflow.ai', false),
  ('TensorKit', 'Machine learning framework', 'AI/ML', 'Open Source', 4.9, '5.2M', 'https://tensorkit.io', true),
  ('DataVault DB', 'High-performance distributed database', 'Database', 'Open Source', 4.6, '890K', 'https://datavault.db', false),
  ('SecureShield', 'Enterprise cybersecurity platform', 'Security', 'Enterprise', 4.8, '420K', 'https://secureshield.io', true)
ON CONFLICT DO NOTHING;

SELECT 'Zoogel database initialized successfully!' AS status;
