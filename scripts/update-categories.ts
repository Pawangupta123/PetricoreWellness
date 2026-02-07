import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://itnjzcbawqaolmwmyjky.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0bmp6Y2Jhd3Fhb2xtd215amt5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTUwMTM3MSwiZXhwIjoyMDg1MDc3MzcxfQ.36y7h5KNjIOLLaQnW2TInH-1adS2EvUyc5vDm_N7h_E';

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Product to Category mapping
const productCategories: Record<string, string> = {
  // NEURO (Nerve / Neuropathy / Brain support)
  'PetriCobal-CD3': 'Neuro',
  'PETRIGABA-ME': 'Neuro',
  'PETRIGABA-NT': 'Neuro',
  'CitoneX-P': 'Neuro',
  'PetriCobal-Forte': 'Neuro',

  // CNS (Psychiatry / Epilepsy / Migraine / CNS Pain)
  'Petricalm': 'CNS',
  'PETRIDULO-20': 'CNS',
  'Levicor-500': 'CNS',
  'MIGRACOR-PLUS': 'CNS',
  'Petridol-50': 'CNS',
  'Amipet': 'CNS',
  'Divapet': 'CNS',
  'Quetistar': 'CNS',
  'Vilpracor': 'CNS',

  // OTHER (Non-Neuro / Non-CNS)
  'Apricool-40': 'Other',
  'HBCOR': 'Other',
  'Petribone': 'Other',
  'Glizicor-M': 'Other',
  'TELPET-40': 'Other',
  'TELPET-CH': 'Other',
  'TELPET-AM': 'Other',
  'Petristat-A 75': 'Other',
  'Petristat-A 150': 'Other',
  'Neproacor-500': 'Other',
  'Nepracor-500': 'Other',
};

async function main() {
  console.log('🚀 Updating Product Categories\n');

  // Step 1: Create categories if not exist
  console.log('📁 Setting up categories...');
  const categories = ['Neuro', 'CNS', 'Other'];

  for (const name of categories) {
    const { error } = await supabase
      .from('categories')
      .upsert({ name }, { onConflict: 'name' });

    if (error) {
      console.error(`  ❌ Category ${name}: ${error.message}`);
    } else {
      console.log(`  ✅ Category: ${name}`);
    }
  }

  // Step 2: Get all products
  const { data: products, error } = await supabase
    .from('products')
    .select('id, name, category');

  if (error || !products) {
    console.error('❌ Failed to fetch products:', error?.message);
    return;
  }

  console.log(`\n📦 Updating ${products.length} products...\n`);

  let updated = 0;
  let skipped = 0;

  for (const product of products) {
    // Find matching category
    let newCategory: string | null = null;

    // Exact match first
    if (productCategories[product.name]) {
      newCategory = productCategories[product.name];
    } else {
      // Partial match for products with variants (e.g., "Amipet 10" matches "Amipet")
      for (const [key, cat] of Object.entries(productCategories)) {
        if (product.name.startsWith(key) || product.name.includes(key)) {
          newCategory = cat;
          break;
        }
      }
    }

    if (newCategory && newCategory !== product.category) {
      const { error: updateError } = await supabase
        .from('products')
        .update({ category: newCategory })
        .eq('id', product.id);

      if (updateError) {
        console.error(`  ❌ ${product.name}: ${updateError.message}`);
      } else {
        console.log(`  ✅ ${product.name}: ${product.category || 'none'} → ${newCategory}`);
        updated++;
      }
    } else if (newCategory) {
      console.log(`  ⏭️  ${product.name}: already ${newCategory}`);
      skipped++;
    } else {
      console.log(`  ⚠️  ${product.name}: no mapping found, keeping "${product.category}"`);
      skipped++;
    }
  }

  console.log(`\n📊 Results: ${updated} updated, ${skipped} skipped`);
  console.log('\n✨ Done!');
}

main().catch(console.error);
