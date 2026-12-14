-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- interiors table
-- Stores curated interior design images with
-- AI-generated metadata tags and affiliate links.
-- ============================================
CREATE TABLE IF NOT EXISTS interiors (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  image_url       TEXT NOT NULL,
  original_source TEXT NOT NULL CHECK (original_source IN ('unsplash', 'pexels')),
  author_name     TEXT,
  author_profile_url TEXT,
  concept_style   TEXT NOT NULL,
  space_type      TEXT NOT NULL,
  dominant_colors TEXT[] NOT NULL DEFAULT '{}',
  key_items       TEXT[] NOT NULL DEFAULT '{}',
  affiliate_links JSONB DEFAULT '{}',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- interior_products table
-- Stores extracted product/furniture items with
-- auto-generated affiliate shopping links.
-- ============================================
CREATE TABLE IF NOT EXISTS interior_products (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  interior_id     UUID REFERENCES interiors(id) ON DELETE CASCADE,
  product_name    TEXT NOT NULL,
  product_name_kr TEXT,
  search_keyword  TEXT NOT NULL,
  category        TEXT,
  affiliate_links JSONB NOT NULL DEFAULT '{}',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Unique constraint to prevent duplicate image URLs
CREATE UNIQUE INDEX IF NOT EXISTS idx_interiors_image_url ON interiors (image_url);

-- Index for filtering by style
CREATE INDEX IF NOT EXISTS idx_interiors_concept_style ON interiors (concept_style);

-- Index for filtering by space type
CREATE INDEX IF NOT EXISTS idx_interiors_space_type ON interiors (space_type);

-- Composite index for common query pattern
CREATE INDEX IF NOT EXISTS idx_interiors_style_space ON interiors (concept_style, space_type);

-- Index for interior products
CREATE INDEX IF NOT EXISTS idx_interior_products_interior ON interior_products (interior_id);
