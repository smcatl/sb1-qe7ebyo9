/*
  # Add Featured Product Support

  1. Changes
    - Add `featured` boolean column to products table
    - Add `featured_order` integer column to products table
    - Add `type` enum column to products table
    - Add check constraint to ensure featured_order is positive
    - Add index on featured and featured_order columns for faster queries

  2. Notes
    - featured_order is only used for featured products
    - Lower featured_order values appear first
*/

-- Add new columns
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS featured boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS featured_order integer,
ADD COLUMN IF NOT EXISTS type text CHECK (type IN ('router', 'switch', 'access_point'));

-- Add check constraint for featured_order
ALTER TABLE products 
ADD CONSTRAINT featured_order_positive 
CHECK (featured_order IS NULL OR featured_order > 0);

-- Create index for faster featured product queries
CREATE INDEX IF NOT EXISTS idx_products_featured_order 
ON products (featured, featured_order)
WHERE featured = true;

-- Update existing products to have a type if needed
UPDATE products 
SET type = 'router' 
WHERE type IS NULL;