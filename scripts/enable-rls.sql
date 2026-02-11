-- ============================================
-- Enable Row Level Security (RLS) on all tables
-- Run this in Supabase SQL Editor
-- ============================================

-- 1. Enable RLS on all tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;

-- 2. Create policies for PUBLIC READ access (anyone can view products)

-- Drop existing policies if they exist (to allow re-running this script)
DROP POLICY IF EXISTS "Allow public read access on products" ON products;
DROP POLICY IF EXISTS "Allow public read access on categories" ON categories;
DROP POLICY IF EXISTS "Allow public read access on product_images" ON product_images;

-- Products: Allow anyone to read all products
CREATE POLICY "Allow public read access on products"
ON products
FOR SELECT
TO public
USING (true);

-- Categories: Allow anyone to read all categories
CREATE POLICY "Allow public read access on categories"
ON categories
FOR SELECT
TO public
USING (true);

-- Product Images: Allow anyone to read all product images
CREATE POLICY "Allow public read access on product_images"
ON product_images
FOR SELECT
TO public
USING (true);

-- 3. Write operations (INSERT, UPDATE, DELETE) are ONLY allowed via service role key
-- No additional policies needed - by default, only authenticated service role can write

-- ============================================
-- 4. STORAGE BUCKET RLS POLICIES
-- ============================================

-- Drop existing storage policies if they exist
DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
DROP POLICY IF EXISTS "Service role can manage product images" ON storage.objects;

-- Allow public to read product images
CREATE POLICY "Public can view product images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'product-images');

-- Only service role can upload/update/delete images
CREATE POLICY "Service role can manage product images"
ON storage.objects FOR ALL
TO service_role
USING (bucket_id = 'product-images')
WITH CHECK (bucket_id = 'product-images');

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
-- Run these to verify RLS is enabled:

-- Check RLS status on all tables
SELECT
  schemaname,
  tablename,
  rowsecurity as rls_enabled
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN ('products', 'categories', 'product_images');

-- Check existing policies
SELECT
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- ============================================
-- ROLLBACK (if needed)
-- ============================================
-- If you need to disable RLS (NOT RECOMMENDED in production):
--
-- ALTER TABLE products DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE categories DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE product_images DISABLE ROW LEVEL SECURITY;
--
-- DROP POLICY IF EXISTS "Allow public read access on products" ON products;
-- DROP POLICY IF EXISTS "Allow public read access on categories" ON categories;
-- DROP POLICY IF EXISTS "Allow public read access on product_images" ON product_images;
