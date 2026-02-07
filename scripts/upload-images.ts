
import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

// Supabase config - using service role key for admin access
const supabaseUrl = 'https://itnjzcbawqaolmwmyjky.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0bmp6Y2Jhd3Fhb2xtd215amt5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTUwMTM3MSwiZXhwIjoyMDg1MDc3MzcxfQ.36y7h5KNjIOLLaQnW2TInH-1adS2EvUyc5vDm_N7h_E';

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUCKET_NAME = 'product-images';

// Folder structure expected:
// product-images/
//   ├── neurogen-plus/
//   │   ├── 1.jpg (or .png, .webp)
//   │   ├── 2.jpg
//   │   ├── 3.jpg
//   │   └── 4.jpg
//   ├── nervex-forte/
//   │   ├── 1.jpg
//   │   ├── 2.jpg
//   │   └── ...

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];

function getContentType(ext: string): string {
  const types: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
  };
  return types[ext] || 'image/jpeg';
}

async function getProductBySlug(slug: string) {
  // Try slug first
  const { data } = await supabase
    .from('products')
    .select('id, slug, name')
    .eq('slug', slug)
    .single();

  return data;
}

async function uploadImage(
  localPath: string,
  storagePath: string,
): Promise<string | null> {
  const fileBuffer = fs.readFileSync(localPath);
  const ext = path.extname(localPath).toLowerCase();

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(storagePath, fileBuffer, {
      contentType: getContentType(ext),
      upsert: true,
    });

  if (error) {
    console.error(`  Upload error: ${error.message}`);
    return null;
  }

  // Get public URL
  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(storagePath);
  return data.publicUrl;
}

async function processProductFolder(folderPath: string, folderName: string) {
  // Get all image files, sorted by name
  const files = fs
    .readdirSync(folderPath)
    .filter((f) => IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase()))
    .sort();

  if (files.length === 0) {
    console.log(`  No images found in ${folderName}`);
    return;
  }

  // Find product by slug (folder name)
  const product = await getProductBySlug(folderName);

  if (!product) {
    console.error(`  Product not found for slug: ${folderName}`);
    return;
  }

  console.log(`  Found product: ${product.name} (${files.length} images)`);

  // Delete existing images for this product
  await supabase.from('product_images').delete().eq('product_id', product.id);

  let primarySet = false;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const localPath = path.join(folderPath, file);
    const ext = path.extname(file).toLowerCase();
    const storagePath = `${folderName}/${i + 1}${ext}`;

    console.log(`    Uploading ${file}...`);

    const publicUrl = await uploadImage(localPath, storagePath);

    if (publicUrl) {
      const isPrimary = !primarySet;
      if (isPrimary) primarySet = true;

      // Insert into product_images table
      const { error } = await supabase.from('product_images').insert({
        product_id: product.id,
        image_url: publicUrl,
        sort_order: i,
        is_primary: isPrimary,
      });

      if (error) {
        console.error(`    DB error: ${error.message}`);
      } else {
        console.log(`    Done: ${storagePath}${isPrimary ? ' (primary)' : ''}`);
      }

      // Update product's main image_url with primary image
      if (isPrimary) {
        await supabase
          .from('products')
          .update({ image_url: publicUrl })
          .eq('id', product.id);
      }
    }
  }
}

async function ensureBucket() {
  // Check if bucket exists, create if not
  const { data: buckets } = await supabase.storage.listBuckets();
  const exists = buckets?.some((b) => b.name === BUCKET_NAME);

  if (!exists) {
    console.log(`Creating storage bucket: ${BUCKET_NAME}...`);
    const { error } = await supabase.storage.createBucket(BUCKET_NAME, {
      public: true,
      fileSizeLimit: 5 * 1024 * 1024, // 5MB max
    });
    if (error) {
      console.error(`Failed to create bucket: ${error.message}`);
      return false;
    }
    console.log(`Bucket "${BUCKET_NAME}" created!\n`);
  } else {
    console.log(`Bucket "${BUCKET_NAME}" exists.\n`);
  }
  return true;
}

async function main() {
  // Images folder path - change this to your images folder
  const imagesDir = path.join(__dirname, '..', 'product-images');

  console.log('=== Petricore Image Uploader ===\n');

  // Ensure storage bucket exists
  const bucketReady = await ensureBucket();
  if (!bucketReady) {
    console.error('Cannot proceed without storage bucket.');
    return;
  }

  if (!fs.existsSync(imagesDir)) {
    console.log(`Images folder not found: ${imagesDir}`);
    console.log('\nCreate this folder structure:');
    console.log('product-images/');
    console.log('  product-slug-name/');
    console.log('    1.jpg');
    console.log('    2.jpg');
    console.log('    3.jpg');
    console.log('    4.jpg');

    // Create the folder
    fs.mkdirSync(imagesDir, { recursive: true });
    console.log(`\nCreated folder: ${imagesDir}`);
    console.log('Add your product image folders and run again.');
    return;
  }

  // Get all product folders
  const folders = fs
    .readdirSync(imagesDir)
    .filter((f) => fs.statSync(path.join(imagesDir, f)).isDirectory())
    .sort();

  if (folders.length === 0) {
    console.log('No product folders found in product-images/');
    console.log('Create folders named by product slug (e.g., neurogen-plus/)');
    return;
  }

  console.log(`Found ${folders.length} product folders\n`);

  let uploaded = 0;
  let failed = 0;

  for (const folder of folders) {
    console.log(`\nProcessing: ${folder}`);
    try {
      await processProductFolder(path.join(imagesDir, folder), folder);
      uploaded++;
    } catch (err) {
      console.error(`  Error: ${err}`);
      failed++;
    }
  }

  console.log(`\n=== Results: ${uploaded} products processed, ${failed} failed ===`);
}

main().catch(console.error);
