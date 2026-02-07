-- Add ingredients column to products table
-- This will store parsed ingredients from composition field

ALTER TABLE products
ADD COLUMN IF NOT EXISTS ingredients JSONB;

-- Parse composition and create structured ingredients
-- Format: [{"name": "Methylcobalamin", "dosage": "1500mcg"}, ...]

UPDATE products
SET ingredients = (
  SELECT jsonb_agg(
    jsonb_build_object(
      'name',
      CASE
        WHEN ingredient ~ '\d' THEN
          TRIM(regexp_replace(ingredient, '\s*\d+[\d.,]*\s*(mg|mcg|g|ml|iu|%|units?)\s*$', '', 'i'))
        ELSE
          TRIM(ingredient)
      END,
      'dosage',
      CASE
        WHEN ingredient ~ '\d' THEN
          TRIM(regexp_replace(ingredient, '^.+?(\d+[\d.,]*\s*(?:mg|mcg|g|ml|iu|%|units?))\s*$', '\1', 'i'))
        ELSE
          NULL
      END
    )
  )
  FROM unnest(string_to_array(composition, '+')) AS ingredient
  WHERE composition IS NOT NULL AND composition != ''
)
WHERE composition IS NOT NULL AND composition != '';

-- For products without composition, set empty array
UPDATE products
SET ingredients = '[]'::jsonb
WHERE ingredients IS NULL;

-- Add comment
COMMENT ON COLUMN products.ingredients IS 'JSON array of ingredients with name and dosage: [{"name": "...", "dosage": "..."}]';

-- Verify the update
SELECT
  name,
  composition,
  ingredients
FROM products
WHERE composition IS NOT NULL
LIMIT 5;
