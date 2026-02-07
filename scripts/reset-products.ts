import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://itnjzcbawqaolmwmyjky.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0bmp6Y2Jhd3Fhb2xtd215amt5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTUwMTM3MSwiZXhwIjoyMDg1MDc3MzcxfQ.36y7h5KNjIOLLaQnW2TInH-1adS2EvUyc5vDm_N7h_E';

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const newProducts = [
  { name: 'PetriCobal-CD3', category: 'Tablets', short_description: 'PetriCobal-CD3 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: true, image_url: '' },
  { name: 'Petricalm', category: 'Tablets', short_description: 'Petricalm Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: true, image_url: '' },
  { name: 'PETRIGABA-ME', category: 'Tablets', short_description: 'PETRIGABA-ME Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'PETRIGABA-NT', category: 'Tablets', short_description: 'PETRIGABA-NT Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Apricool-40', category: 'Tablets', short_description: 'Apricool-40 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Petribone', category: 'Tablets', short_description: 'Petribone Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: true, image_url: '' },
  { name: 'HBCOR', category: 'Tablets', short_description: 'HBCOR Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'PetriCobal-Forte', category: 'Tablets', short_description: 'PetriCobal-Forte Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'PETRIDULO-20', category: 'Tablets', short_description: 'PETRIDULO-20 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Levicor-500', category: 'Tablets', short_description: 'Levicor-500 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Glizicor-M', category: 'Tablets', short_description: 'Glizicor-M Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'TELPET-40', category: 'Tablets', short_description: 'TELPET-40 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'MIGRACOR-PLUS', category: 'Tablets', short_description: 'MIGRACOR-PLUS Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: true, image_url: '' },
  { name: 'Petridol-50', category: 'Tablets', short_description: 'Petridol-50 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Petristat-A 75', category: 'Tablets', short_description: 'Petristat-A 75 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'TELPET-CH', category: 'Tablets', short_description: 'TELPET-CH Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Amipet', category: 'Tablets', short_description: 'Amipet Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Divapet', category: 'Tablets', short_description: 'Divapet Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Quetistar', category: 'Tablets', short_description: 'Quetistar Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Vilpracor', category: 'Tablets', short_description: 'Vilpracor Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Neproacor-500', category: 'Tablets', short_description: 'Neproacor-500 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'CitoneX-P', category: 'Tablets', short_description: 'CitoneX-P Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'Petristat-A 150', category: 'Tablets', short_description: 'Petristat-A 150 Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
  { name: 'TELPET-AM', category: 'Tablets', short_description: 'TELPET-AM Tablet', full_description: '', composition: '', dosage: '', packaging: '', featured: false, image_url: '' },
];

async function main() {
  console.log('🚀 Petricore - Reset & Add New Products\n');

  // Step 1: Delete all existing products
  console.log('🗑️  Deleting all existing products...');
  const { error: deleteError } = await supabase
    .from('products')
    .delete()
    .neq('id', '00000000-0000-0000-0000-000000000000'); // deletes all rows

  if (deleteError) {
    console.error('❌ Delete failed:', deleteError.message);
    return;
  }
  console.log('✅ All old products deleted!\n');

  // Step 2: Add "Tablets" category
  console.log('📁 Setting up Tablets category...');
  const { error: catError } = await supabase
    .from('categories')
    .upsert({ name: 'Tablets' }, { onConflict: 'name' });

  if (catError) {
    console.error('❌ Category error:', catError.message);
  } else {
    console.log('✅ Category "Tablets" ready!\n');
  }

  // Step 3: Insert new products
  console.log(`📦 Adding ${newProducts.length} new products...\n`);

  let success = 0;
  let failed = 0;

  for (const product of newProducts) {
    const { error } = await supabase
      .from('products')
      .insert(product);

    if (error) {
      console.error(`  ❌ ${product.name}: ${error.message}`);
      failed++;
    } else {
      console.log(`  ✅ ${product.name}`);
      success++;
    }
  }

  console.log(`\n📊 Results: ${success} added, ${failed} failed`);
  console.log('\n✨ Done! Ab Supabase dashboard pe check kar lo.');
}

main().catch(console.error);
