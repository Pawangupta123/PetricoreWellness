
import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

// Supabase config - using service role key for admin access
const supabaseUrl = 'https://itnjzcbawqaolmwmyjky.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0bmp6Y2Jhd3Fhb2xtd215amt5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTUwMTM3MSwiZXhwIjoyMDg1MDc3MzcxfQ.36y7h5KNjIOLLaQnW2TInH-1adS2EvUyc5vDm_N7h_E';

const supabase = createClient(supabaseUrl, supabaseServiceKey);

interface Product {
  name: string;
  category: string;
  short_description: string;
  full_description: string;
  composition: string;
  dosage: string;
  packaging: string;
  featured: boolean;
  image_url?: string;
}

function parseCSV(content: string): Product[] {
  const lines = content.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());

  const products: Product[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());

    if (values.length >= 8) {
      products.push({
        name: values[0],
        category: values[1],
        short_description: values[2],
        full_description: values[3],
        composition: values[4],
        dosage: values[5],
        packaging: values[6],
        featured: values[7]?.toLowerCase() === 'true',
        image_url: values[8] || undefined,
      });
    }
  }

  return products;
}

async function setupCategories() {
  console.log('📁 Setting up categories...');

  const categories = ['Neuro', 'CNS'];

  for (const name of categories) {
    const { error } = await supabase
      .from('categories')
      .upsert({ name }, { onConflict: 'name' });

    if (error) {
      console.error(`  ❌ Error creating category ${name}:`, error.message);
    } else {
      console.log(`  ✅ Category: ${name}`);
    }
  }
}

async function importProducts(products: Product[]) {
  console.log(`\n📦 Importing ${products.length} products...\n`);

  let success = 0;
  let failed = 0;

  for (const product of products) {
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
}

async function main() {
  console.log('🚀 Petricore Product Importer\n');

  // Setup categories first
  await setupCategories();

  // Read CSV file
  const csvPath = path.join(__dirname, '..', 'products-template.csv');

  if (!fs.existsSync(csvPath)) {
    console.error('❌ products-template.csv not found!');
    console.log('Create products-template.csv with your products first.');
    return;
  }

  const csvContent = fs.readFileSync(csvPath, 'utf-8');
  const products = parseCSV(csvContent);

  if (products.length === 0) {
    console.log('⚠️ No products found in CSV');
    return;
  }

  // Import products
  await importProducts(products);

  console.log('\n✨ Done!');
}

main().catch(console.error);
