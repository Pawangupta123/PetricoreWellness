-- Add new columns to products table for detailed product information

-- Add indications column (TEXT for flexible content)
ALTER TABLE products
ADD COLUMN IF NOT EXISTS indications TEXT;

-- Add side_effects column
ALTER TABLE products
ADD COLUMN IF NOT EXISTS side_effects TEXT;

-- Add precautions column
ALTER TABLE products
ADD COLUMN IF NOT EXISTS precautions TEXT;

-- Add storage_instructions column
ALTER TABLE products
ADD COLUMN IF NOT EXISTS storage_instructions TEXT DEFAULT 'Store in a cool, dry place below 25°C. Keep out of reach of children.';

-- Sample data update for existing products
UPDATE products
SET
  indications = CASE
    WHEN category = 'Neuro' THEN 'Treatment and prevention of neurological disorders and nerve-related conditions|Helps in managing nutritional deficiencies and supporting recovery|To be used as directed by a registered medical practitioner'
    WHEN category = 'CNS' THEN 'Management of central nervous system disorders and related complications|Helps in managing nutritional deficiencies and supporting recovery|To be used as directed by a registered medical practitioner'
    ELSE 'Supports overall health and wellness as prescribed by healthcare professionals|Helps in managing nutritional deficiencies and supporting recovery|To be used as directed by a registered medical practitioner'
  END,
  side_effects = 'Allergic Reactions: Discontinue use if you experience rash, itching, or swelling|Pregnancy & Lactation: Consult your doctor before use during pregnancy or breastfeeding|Drug Interactions: Inform your doctor about all medications you are currently taking|Storage: Keep out of reach of children. Store in a cool, dry place below 25°C',
  precautions = 'Always consult a healthcare professional for specific medical advice|Do not exceed recommended dosage|Not recommended for children under 12 without medical supervision|Keep out of reach of children',
  storage_instructions = 'Store in a cool, dry place below 25°C. Keep out of reach of children. Protect from moisture and direct sunlight.'
WHERE indications IS NULL;

-- Comments for documentation
COMMENT ON COLUMN products.indications IS 'Pipe-separated list of product indications and usage guidelines';
COMMENT ON COLUMN products.side_effects IS 'Pipe-separated list of side effects and precautions';
COMMENT ON COLUMN products.precautions IS 'Pipe-separated list of precautions';
COMMENT ON COLUMN products.storage_instructions IS 'Storage instructions for the product';
