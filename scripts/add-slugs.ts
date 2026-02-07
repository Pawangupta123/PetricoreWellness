import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://itnjzcbawqaolmwmyjky.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0bmp6Y2Jhd3Fhb2xtd215amt5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTUwMTM3MSwiZXhwIjoyMDg1MDc3MzcxfQ.36y7h5KNjIOLLaQnW2TInH-1adS2EvUyc5vDm_N7h_E';

const supabase = createClient(supabaseUrl, supabaseServiceKey);

function createSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// Product descriptions for SEO - unique content for each product
const productSEO: Record<string, { short_description: string; full_description: string }> = {
  'PetriCobal-CD3': {
    short_description: 'Methylcobalamin, Cholecalciferol & Vitamin D3 supplement tablet for nerve health and bone strength.',
    full_description: 'PetriCobal-CD3 is a premium combination of Methylcobalamin and Cholecalciferol (Vitamin D3) designed to support nerve health, bone density, and overall well-being. Ideal for patients with vitamin B12 and D3 deficiency. Manufactured by Petricor Wellness under strict WHO-GMP standards.',
  },
  'Petricalm': {
    short_description: 'Anxiolytic and calming tablet for stress relief and anxiety management.',
    full_description: 'Petricalm is formulated for effective management of anxiety, stress, and nervous tension. Provides a calming effect while maintaining mental alertness. Trusted by healthcare professionals for safe anxiety management. Manufactured by Petricor Wellness.',
  },
  'PETRIGABA-ME': {
    short_description: 'Gabapentin and Methylcobalamin combination for neuropathic pain relief.',
    full_description: 'PETRIGABA-ME combines Gabapentin with Methylcobalamin for effective management of neuropathic pain and nerve damage. Provides dual-action pain relief and nerve repair support. A trusted formulation by Petricor Wellness for neurological care.',
  },
  'PETRIGABA-NT': {
    short_description: 'Gabapentin and Nortriptyline tablet for nerve pain and neuropathy treatment.',
    full_description: 'PETRIGABA-NT is an advanced combination of Gabapentin and Nortriptyline designed for effective neuropathic pain management. Provides comprehensive relief from nerve pain, tingling, and numbness. Quality assured by Petricor Wellness.',
  },
  'Apricool-40': {
    short_description: 'Aprepitant 40mg antiemetic tablet for prevention of nausea and vomiting.',
    full_description: 'Apricool-40 contains Aprepitant 40mg, a potent antiemetic for the prevention of chemotherapy-induced and post-operative nausea and vomiting. Ensures patient comfort during treatment. Manufactured by Petricor Wellness.',
  },
  'Petribone': {
    short_description: 'Calcium, Vitamin D3 and mineral supplement for bone health and strength.',
    full_description: 'Petribone is a comprehensive bone health supplement containing Calcium, Vitamin D3, and essential minerals. Supports bone density, prevents osteoporosis, and promotes skeletal strength. A quality product by Petricor Wellness.',
  },
  'HBCOR': {
    short_description: 'Hepatoprotective tablet for liver health and function support.',
    full_description: 'HBCOR is a hepatoprotective formulation designed to support liver health and function. Aids in detoxification and liver cell regeneration. Recommended by healthcare professionals. Manufactured under WHO-GMP standards by Petricor Wellness.',
  },
  'PetriCobal-Forte': {
    short_description: 'High-strength Methylcobalamin tablet for severe B12 deficiency and nerve support.',
    full_description: 'PetriCobal-Forte is a high-potency Methylcobalamin formulation for the treatment of severe Vitamin B12 deficiency and associated nerve damage. Supports nerve regeneration and cognitive function. Premium quality by Petricor Wellness.',
  },
  'PETRIDULO-20': {
    short_description: 'Duloxetine 20mg tablet for depression, anxiety, and neuropathic pain management.',
    full_description: 'PETRIDULO-20 contains Duloxetine 20mg, an SNRI antidepressant effective for major depressive disorder, generalized anxiety, and diabetic neuropathic pain. Provides balanced mood support. Manufactured by Petricor Wellness.',
  },
  'Levicor-500': {
    short_description: 'Levetiracetam 500mg antiepileptic tablet for seizure control.',
    full_description: 'Levicor-500 contains Levetiracetam 500mg, a modern antiepileptic drug for the treatment of partial and generalized seizures. Well-tolerated with minimal drug interactions. Quality assured by Petricor Wellness.',
  },
  'Glizicor-M': {
    short_description: 'Gliclazide and Metformin combination for type 2 diabetes management.',
    full_description: 'Glizicor-M is a dual-action antidiabetic combining Gliclazide and Metformin for effective blood sugar control in type 2 diabetes. Provides comprehensive glycemic management. Manufactured by Petricor Wellness under WHO-GMP standards.',
  },
  'TELPET-40': {
    short_description: 'Telmisartan 40mg antihypertensive tablet for blood pressure control.',
    full_description: 'TELPET-40 contains Telmisartan 40mg, a long-acting ARB for effective 24-hour blood pressure control. Provides cardiovascular protection and kidney function support. A trusted formulation by Petricor Wellness.',
  },
  'MIGRACOR-PLUS': {
    short_description: 'Advanced migraine relief tablet with multi-action pain management.',
    full_description: 'MIGRACOR-PLUS is an advanced formulation designed for effective migraine and severe headache relief. Provides fast-acting multi-action pain management with minimal side effects. Manufactured by Petricor Wellness.',
  },
  'Petridol-50': {
    short_description: 'Tramadol-based pain relief tablet for moderate to severe pain management.',
    full_description: 'Petridol-50 is formulated for the management of moderate to severe pain. Provides effective analgesic action for post-operative, musculoskeletal, and chronic pain conditions. Quality product by Petricor Wellness.',
  },
  'Petristat-A 75': {
    short_description: 'Clopidogrel and Aspirin 75mg tablet for cardiovascular protection.',
    full_description: 'Petristat-A 75 combines Clopidogrel with Aspirin 75mg for dual antiplatelet therapy. Prevents blood clots and reduces risk of heart attack and stroke. A cardiovascular care product by Petricor Wellness.',
  },
  'TELPET-CH': {
    short_description: 'Telmisartan and Chlorthalidone combination for hypertension management.',
    full_description: 'TELPET-CH combines Telmisartan with Chlorthalidone for superior blood pressure control. Dual-action antihypertensive for patients requiring combination therapy. Manufactured by Petricor Wellness.',
  },
  'Amipet': {
    short_description: 'Amitriptyline-based tablet for depression, nerve pain, and migraine prevention.',
    full_description: 'Amipet contains Amitriptyline for the treatment of depression, neuropathic pain, and migraine prophylaxis. A versatile CNS medication trusted by healthcare professionals. Quality assured by Petricor Wellness.',
  },
  'Divapet': {
    short_description: 'Divalproex Sodium tablet for epilepsy and mood stabilization.',
    full_description: 'Divapet contains Divalproex Sodium for the management of epilepsy, bipolar disorder, and migraine prevention. Provides effective seizure control and mood stabilization. Manufactured by Petricor Wellness.',
  },
  'Quetistar': {
    short_description: 'Quetiapine-based tablet for schizophrenia and bipolar disorder treatment.',
    full_description: 'Quetistar contains Quetiapine for the treatment of schizophrenia, bipolar disorder, and major depressive episodes. An atypical antipsychotic with favorable safety profile. Product of Petricor Wellness.',
  },
  'Vilpracor': {
    short_description: 'Vilazodone-based antidepressant tablet for major depressive disorder.',
    full_description: 'Vilpracor contains Vilazodone for the treatment of major depressive disorder. A modern SSRI with partial serotonin agonist activity for improved tolerability. Manufactured by Petricor Wellness.',
  },
  'Neproacor-500': {
    short_description: 'Naproxen 500mg anti-inflammatory tablet for pain and inflammation.',
    full_description: 'Neproacor-500 contains Naproxen 500mg, a potent NSAID for the management of pain, inflammation, and fever. Effective for arthritis, musculoskeletal pain, and dental pain. Quality product by Petricor Wellness.',
  },
  'CitoneX-P': {
    short_description: 'Citicoline and Piracetam combination for cognitive enhancement and brain health.',
    full_description: 'CitoneX-P combines Citicoline with Piracetam for enhanced cognitive function, memory support, and neuroprotection. Ideal for age-related cognitive decline and stroke recovery. Premium formulation by Petricor Wellness.',
  },
  'Petristat-A 150': {
    short_description: 'Clopidogrel and Aspirin 150mg tablet for enhanced cardiovascular protection.',
    full_description: 'Petristat-A 150 combines Clopidogrel with Aspirin 150mg for intensive dual antiplatelet therapy. Provides enhanced protection against cardiovascular events. A trusted cardiac care product by Petricor Wellness.',
  },
  'TELPET-AM': {
    short_description: 'Telmisartan and Amlodipine combination for comprehensive blood pressure control.',
    full_description: 'TELPET-AM combines Telmisartan with Amlodipine for dual-mechanism blood pressure control. Provides superior 24-hour antihypertensive efficacy. Manufactured under WHO-GMP standards by Petricor Wellness.',
  },
};

async function main() {
  console.log('🚀 Adding slugs & SEO descriptions to products...\n');

  // Step 1: Add slug column if not exists
  console.log('📁 Adding slug column...');
  const { error: colError } = await supabase.rpc('exec_sql', {
    sql: `ALTER TABLE products ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;`,
  });

  // If RPC doesn't work, try direct SQL approach
  if (colError) {
    console.log('⚠️  RPC not available, trying direct approach...');
    // The column might already exist or we'll add it via dashboard
  }

  // Step 2: Get all products
  const { data: products, error } = await supabase
    .from('products')
    .select('*');

  if (error || !products) {
    console.error('❌ Failed to fetch products:', error?.message);
    return;
  }

  console.log(`\n📦 Updating ${products.length} products...\n`);

  let success = 0;
  let failed = 0;

  for (const product of products) {
    const slug = createSlug(product.name);
    const seoData = productSEO[product.name];

    const updateData: Record<string, string> = { slug };

    if (seoData) {
      updateData.short_description = seoData.short_description;
      updateData.full_description = seoData.full_description;
    }

    const { error: updateError } = await supabase
      .from('products')
      .update(updateData)
      .eq('id', product.id);

    if (updateError) {
      console.error(`  ❌ ${product.name} (${slug}): ${updateError.message}`);
      failed++;
    } else {
      console.log(`  ✅ ${product.name} → /${slug}`);
      success++;
    }
  }

  console.log(`\n📊 Results: ${success} updated, ${failed} failed`);
  console.log('\n✨ Done!');
}

main().catch(console.error);
