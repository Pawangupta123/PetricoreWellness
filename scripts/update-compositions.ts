import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Load env vars from .env.local manually
const envPath = path.resolve(__dirname, '../.env.local');
const envContent = fs.readFileSync(envPath, 'utf-8');
for (const line of envContent.split('\n')) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const eqIndex = trimmed.indexOf('=');
  if (eqIndex === -1) continue;
  const key = trimmed.slice(0, eqIndex).trim();
  const value = trimmed.slice(eqIndex + 1).trim();
  process.env[key] = value;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// Parse composition string into ingredients JSON
function parseComposition(composition: string) {
  if (!composition) return [];
  return composition.split('+').map((ingredient) => {
    const trimmed = ingredient.trim();
    const match = trimmed.match(/^(.+?)\s*(\d+[\d.,]*\s*(?:mg|mcg|g|ml|iu|%|units?)?)\s*$/i);
    return {
      name: match ? match[1].trim() : trimmed,
      dosage: match ? match[2].trim() : null,
    };
  });
}

// Product name → Updated composition mapping
const compositionUpdates: Record<string, string> = {
  'PetriCobal-CD3':
    'Mecobalamin 1500mcg + Alpha Lipoic Acid 100mg + Benfotiamine 150mg + Folic Acid 1.5mg + Chromium Picolinate 200mcg + Inositol 100mg + Pyridoxine HCl 3mg + Vitamin D3 1000IU + Calcium Carbonate 500mg',
  'Petrigaba-ME':
    'Gabapentin 300mg + Methylcobalamin 500mcg',
  'Petricalm':
    'Flupentixol 0.5mg + Melitracen 10mg',
  'Petrigaba-NT':
    'Gabapentin 400mg + Nortriptyline 10mg',
  'Petridulo-20':
    'Duloxetine 20mg',
  'Levicor-500':
    'Levetiracetam 500mg',
  'Migracor-Plus 40/10':
    'Propranolol HCl 40mg (SR) + Flunarizine 10mg',
  'Petridol-50':
    'Tapentadol 50mg',
  'Amipet-10/25':
    'Amitriptyline HCl 10mg / 25mg',
  'Divapet-250/500':
    'Divalproex 250mg / 500mg (ER)',
  'Quetistar-25/50':
    'Quetiapine 25mg / 50mg',
  'Vilpracor-200/300/500':
    'Sodium Valproate + Valproic Acid Combination',
  'Nepracor-500':
    'Naproxen 500mg',
  'Citonex-P':
    'Citicoline 500mg + Piracetam 800mg',
  'Apricool-40':
    'Esomeprazole 40mg',
  'HBCOR':
    'Ferrous Bis-Glycinate 300mg + Zinc 15mg + Folic Acid 1mg + Methylcobalamin 500mcg',
  'Petribone':
    'Calcium Carbonate 500mg + Vitamin D3 250mg',
  'PetriCobal-Forte':
    'Methylcobalamin 1500mcg + Alpha Lipoic Acid 100mg + Pyridoxine HCl 3mg + Folic Acid 1.5mg',
  'Glizicor-M 60/500':
    'Metformin 500mg (ER) + Gliclazide 60mg (MR)',
  'Telpet-40':
    'Telmisartan 40mg',
  'Petristat-A 75':
    'Aspirin 75mg (GR) + Rosuvastatin 10mg',
  'Telpet-CH':
    'Telmisartan 40mg + Chlorthalidone 12.5mg',
  'Petristat-A 150':
    'Aspirin 150mg (GR) + Rosuvastatin 10mg',
  'Telpet-AM':
    'Telmisartan 40mg + Amlodipine 5mg',
};

async function updateCompositions() {
  console.log('Fetching all products from database...\n');

  const { data: products, error } = await supabase
    .from('products')
    .select('id, name, composition');

  if (error) {
    console.error('Error fetching products:', error.message);
    process.exit(1);
  }

  if (!products || products.length === 0) {
    console.log('No products found in database.');
    return;
  }

  console.log(`Found ${products.length} products in database.\n`);

  let updated = 0;
  let notFound = 0;
  const notInDb: string[] = [];

  // Update each product that has a matching composition
  for (const [productName, newComposition] of Object.entries(compositionUpdates)) {
    const product = products.find(
      (p) => p.name.toLowerCase() === productName.toLowerCase()
    );

    if (!product) {
      console.log(`[NOT FOUND] "${productName}" not in database`);
      notInDb.push(productName);
      notFound++;
      continue;
    }

    const ingredients = parseComposition(newComposition);

    const { error: updateError } = await supabase
      .from('products')
      .update({
        composition: newComposition,
        ingredients: ingredients,
      })
      .eq('id', product.id);

    if (updateError) {
      console.error(`[ERROR] "${productName}": ${updateError.message}`);
    } else {
      console.log(`[UPDATED] "${productName}" → composition updated`);
      updated++;
    }
  }

  console.log('\n========== SUMMARY ==========');
  console.log(`Total products in update list: ${Object.keys(compositionUpdates).length}`);
  console.log(`Updated: ${updated}`);
  console.log(`Not found in DB: ${notFound}`);
  if (notInDb.length > 0) {
    console.log(`\nProducts not in database (need to be added first):`);
    notInDb.forEach((name) => console.log(`  - ${name}`));
  }
  console.log('==============================\n');
}

updateCompositions().catch(console.error);
