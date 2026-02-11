'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import type { Product } from '@/shared/types';
import { FormField } from './FormField';
import { CompositionParser } from './CompositionParser';
import { ImageUploader } from './ImageUploader';
import { createSlug } from '@/features/admin/lib/slug';
import { validateProduct, type ValidationErrors } from '@/features/admin/lib/validators';

interface ProductFormProps {
  product?: Product;
  categories: string[];
}

export function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter();
  const isEdit = !!product;

  const [form, setForm] = useState({
    name: product?.name || '',
    category: product?.category || '',
    short_description: product?.short_description || '',
    full_description: product?.full_description || '',
    composition: product?.composition || '',
    dosage: product?.dosage || '',
    packaging: product?.packaging || '',
    featured: product?.featured || false,
    indications: product?.indications || '',
    side_effects: product?.side_effects || '',
    precautions: product?.precautions || '',
    storage_instructions: product?.storage_instructions || 'Store in a cool, dry place below 25°C. Keep out of reach of children.',
    image_url: product?.image_url || '',
  });

  const [images, setImages] = useState<string[]>(() => {
    // Load from product_images table if available (multiple images)
    if (product?.images && product.images.length > 0) {
      return product.images
        .sort((a, b) => a.sort_order - b.sort_order)
        .map(img => img.image_url);
    }
    // Fallback to single image_url field
    return product?.image_url ? [product.image_url] : [];
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [showNewCategory, setShowNewCategory] = useState(false);

  // Tags state for pipe-separated fields
  const [indicationTags, setIndicationTags] = useState<string[]>(
    product?.indications ? product.indications.split('|').filter(Boolean) : []
  );
  const [sideEffectTags, setSideEffectTags] = useState<string[]>(
    product?.side_effects ? product.side_effects.split('|').filter(Boolean) : []
  );
  const [precautionTags, setPrecautionTags] = useState<string[]>(
    product?.precautions ? product.precautions.split('|').filter(Boolean) : []
  );

  const slug = createSlug(form.name);

  // Auto-save draft to localStorage
  useEffect(() => {
    if (!isEdit) {
      const key = 'admin_product_draft';
      const timer = setTimeout(() => {
        localStorage.setItem(key, JSON.stringify(form));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [form, isEdit]);

  // Load draft on mount (only for new products)
  useEffect(() => {
    if (!isEdit) {
      const draft = localStorage.getItem('admin_product_draft');
      if (draft) {
        try {
          const parsed = JSON.parse(draft);
          if (parsed.name) setForm(parsed);
        } catch { /* ignore */ }
      }
    }
  }, [isEdit]);

  const updateField = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleTagKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    tags: string[],
    setTags: (t: string[]) => void,
    field: string
  ) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = e.currentTarget.value.trim();
      if (val && !tags.includes(val)) {
        const updated = [...tags, val];
        setTags(updated);
        updateField(field, updated.join('|'));
        e.currentTarget.value = '';
      }
    }
  };

  const removeTag = (
    index: number,
    tags: string[],
    setTags: (t: string[]) => void,
    field: string
  ) => {
    const updated = tags.filter((_, i) => i !== index);
    setTags(updated);
    updateField(field, updated.join('|'));
  };

  const handleSubmit = async () => {
    const { isValid, errors: validationErrors } = validateProduct(form);
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setSaving(true);
    setErrors({});

    try {
      const body = {
        ...form,
        image_url: images[0] || '',
        images: images, // Send all images to API
        indications: indicationTags.join('|'),
        side_effects: sideEffectTags.join('|'),
        precautions: precautionTags.join('|'),
      };

      const url = isEdit ? `/api/admin/products/${product.id}` : '/api/admin/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        setErrors({ _form: data.error || 'Something went wrong' });
        setSaving(false);
        return;
      }

      // Clear draft
      localStorage.removeItem('admin_product_draft');

      setSuccess(true);
      setTimeout(() => {
        router.push('/admin');
        router.refresh();
      }, 1500);
    } catch {
      setErrors({ _form: 'Network error. Try again.' });
      setSaving(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-20"
      >
        <div className="w-20 h-20 bg-[#1A8D42]/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-[#1A8D42] text-[40px]">check_circle</span>
        </div>
        <h2 className="text-2xl font-extrabold text-[#111814]">
          {isEdit ? 'Product Updated!' : 'Product Created!'}
        </h2>
        <p className="text-gray-500 mt-2">Redirecting to dashboard...</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-extrabold text-[#111814]">
            {isEdit ? 'Edit Product' : 'Add New Product'}
          </h2>
          <p className="text-[13px] text-gray-500 mt-0.5">
            {isEdit ? 'Product ki details update karo' : 'Nayi dawai add karo / Add new medicine'}
          </p>
        </div>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1 text-[13px] text-gray-500 hover:text-gray-700"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back
        </button>
      </div>

      {/* Form Error */}
      {errors._form && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-[13px] font-medium">
          {errors._form}
        </div>
      )}

      {/* Form Sections */}
      <div className="space-y-6">

        {/* Section 1: Basic Info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-200 p-5 space-y-4"
        >
          <h3 className="text-[14px] font-bold text-[#111814] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">info</span>
            Basic Information / Buniyadi Jaankari
          </h3>

          <FormField label="Product Name" labelHindi="Dawai ka Naam" required error={errors.name}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="e.g., PetriCobal-CD3"
              className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
            />
            {slug && (
              <p className="text-[11px] text-gray-400 mt-1">
                URL: /products/<span className="text-[#1A8D42] font-medium">{slug}</span>
              </p>
            )}
          </FormField>

          <FormField label="Category" labelHindi="Vibhag" required error={errors.category}>
            {!showNewCategory ? (
              <div className="flex gap-2">
                <select
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className="flex-1 h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px] bg-white"
                >
                  <option value="">Select category...</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setShowNewCategory(true)}
                  className="h-11 px-3 rounded-xl border border-gray-200 hover:border-[#1A8D42] text-[12px] font-semibold text-gray-600"
                >
                  + New
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="New category name..."
                  className="flex-1 h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newCategory.trim()) {
                      updateField('category', newCategory.trim());
                      setShowNewCategory(false);
                      setNewCategory('');
                    }
                  }}
                  className="h-11 px-3 rounded-xl bg-[#1A8D42] text-white text-[12px] font-semibold"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => { setShowNewCategory(false); setNewCategory(''); }}
                  className="h-11 px-3 rounded-xl border border-gray-200 text-[12px] font-semibold text-gray-600"
                >
                  Cancel
                </button>
              </div>
            )}
          </FormField>

          <FormField label="Featured Product?" labelHindi="Khas Product?">
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => updateField('featured', !form.featured)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  form.featured ? 'bg-[#1A8D42]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    form.featured ? 'translate-x-[22px]' : 'translate-x-0.5'
                  }`}
                />
              </div>
              <span className="text-[13px] text-gray-600">
                {form.featured ? 'Yes - Home page pe dikhega' : 'No'}
              </span>
            </label>
          </FormField>
        </motion.div>

        {/* Section 2: Description */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-gray-200 p-5 space-y-4"
        >
          <h3 className="text-[14px] font-bold text-[#111814] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">description</span>
            Description / Vivaran
          </h3>

          <FormField label="Short Description" labelHindi="Chhota Vivaran" required error={errors.short_description}>
            <textarea
              value={form.short_description}
              onChange={(e) => updateField('short_description', e.target.value)}
              rows={3}
              placeholder="Product ka short description likho..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px] resize-none"
            />
            <p className="text-[11px] text-gray-400 text-right">
              {form.short_description.length}/300
            </p>
          </FormField>

          <FormField label="Full Description" labelHindi="Poora Vivaran">
            <textarea
              value={form.full_description}
              onChange={(e) => updateField('full_description', e.target.value)}
              rows={5}
              placeholder="Product ki puri detail likho..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px] resize-none"
            />
          </FormField>
        </motion.div>

        {/* Section 3: Composition */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl border border-gray-200 p-5 space-y-4"
        >
          <h3 className="text-[14px] font-bold text-[#111814] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">science</span>
            Composition / Tatva
          </h3>

          <FormField
            label="Composition"
            labelHindi="Composition"
            required
            error={errors.composition}
            tooltip="Ingredients ko + se alag karo. Jaise: Methylcobalamin 1500mcg + Cholecalciferol 400IU"
          >
            <input
              type="text"
              value={form.composition}
              onChange={(e) => updateField('composition', e.target.value)}
              placeholder="e.g., Methylcobalamin 1500mcg + Cholecalciferol 400IU"
              className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
            />
          </FormField>

          <CompositionParser composition={form.composition} />
        </motion.div>

        {/* Section 4: Medical Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-gray-200 p-5 space-y-4"
        >
          <h3 className="text-[14px] font-bold text-[#111814] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">medical_information</span>
            Medical Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Dosage" labelHindi="Khuraak" tooltip="e.g., 1 tablet daily after meals">
              <input
                type="text"
                value={form.dosage}
                onChange={(e) => updateField('dosage', e.target.value)}
                placeholder="e.g., 1 tablet daily"
                className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
              />
            </FormField>

            <FormField label="Packaging" labelHindi="Packing" tooltip="e.g., 10x10 Alu-Alu pack">
              <input
                type="text"
                value={form.packaging}
                onChange={(e) => updateField('packaging', e.target.value)}
                placeholder="e.g., 10x10 Blister"
                className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
              />
            </FormField>
          </div>

          {/* Tag Inputs */}
          <FormField label="Indications & Uses" labelHindi="Upyog" tooltip="Type and press Enter to add">
            <div className="flex flex-wrap gap-2 mb-2">
              {indicationTags.map((tag, i) => (
                <span key={i} className="flex items-center gap-1 px-3 py-1 bg-[#1A8D42]/10 text-[#1A8D42] rounded-full text-[12px] font-medium">
                  {tag}
                  <button onClick={() => removeTag(i, indicationTags, setIndicationTags, 'indications')} className="hover:text-red-500">
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </span>
              ))}
            </div>
            <input
              type="text"
              placeholder="Type use/indication and press Enter..."
              className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
              onKeyDown={(e) => handleTagKeyDown(e, indicationTags, setIndicationTags, 'indications')}
            />
          </FormField>

          <FormField label="Side Effects" labelHindi="Side Effects" tooltip="Type and press Enter to add">
            <div className="flex flex-wrap gap-2 mb-2">
              {sideEffectTags.map((tag, i) => (
                <span key={i} className="flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-[12px] font-medium">
                  {tag}
                  <button onClick={() => removeTag(i, sideEffectTags, setSideEffectTags, 'side_effects')} className="hover:text-red-500">
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </span>
              ))}
            </div>
            <input
              type="text"
              placeholder="Type side effect and press Enter..."
              className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
              onKeyDown={(e) => handleTagKeyDown(e, sideEffectTags, setSideEffectTags, 'side_effects')}
            />
          </FormField>

          <FormField label="Precautions" labelHindi="Savdhaniyan" tooltip="Type and press Enter to add">
            <div className="flex flex-wrap gap-2 mb-2">
              {precautionTags.map((tag, i) => (
                <span key={i} className="flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-[12px] font-medium">
                  {tag}
                  <button onClick={() => removeTag(i, precautionTags, setPrecautionTags, 'precautions')} className="hover:text-red-500">
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </span>
              ))}
            </div>
            <input
              type="text"
              placeholder="Type precaution and press Enter..."
              className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
              onKeyDown={(e) => handleTagKeyDown(e, precautionTags, setPrecautionTags, 'precautions')}
            />
          </FormField>

          <FormField label="Storage Instructions" labelHindi="Storage">
            <input
              type="text"
              value={form.storage_instructions}
              onChange={(e) => updateField('storage_instructions', e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
            />
          </FormField>
        </motion.div>

        {/* Section 5: Images */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-xl border border-gray-200 p-5 space-y-4"
        >
          <h3 className="text-[14px] font-bold text-[#111814] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">image</span>
            Product Images / Tasveeren
          </h3>

          {slug ? (
            <ImageUploader
              productSlug={slug}
              existingImages={images}
              onImagesChange={setImages}
            />
          ) : (
            <p className="text-[13px] text-gray-400 text-center py-4">
              Pehle product name likho, phir images upload kar sakte ho
            </p>
          )}
        </motion.div>

        {/* Submit */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-3 pb-8"
        >
          <button
            onClick={() => router.back()}
            className="flex-1 h-12 rounded-xl border-2 border-gray-200 text-gray-600 font-bold text-[14px] hover:bg-gray-50 transition-colors"
          >
            Cancel / Ruko
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex-1 h-12 rounded-xl bg-[#1A8D42] hover:bg-[#157435] disabled:bg-gray-300 text-white font-bold text-[14px] flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#1A8D42]/20"
          >
            {saving ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">save</span>
                {isEdit ? 'Update Product' : 'Save Product / Product Save Karo'}
              </>
            )}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
