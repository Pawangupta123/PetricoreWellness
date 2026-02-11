'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface UploadedImage {
  url: string;
  path: string;
}

interface ImageUploaderProps {
  productSlug: string;
  existingImages: string[];
  onImagesChange: (images: string[]) => void;
}

export function ImageUploader({ productSlug, existingImages, onImagesChange }: ImageUploaderProps) {
  const [images, setImages] = useState<string[]>(existingImages);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File, index: number): Promise<UploadedImage | null> => {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const path = `${productSlug}/${Date.now()}-${index}.${ext}`;

    try {
      // Upload via API route (uses admin client to bypass RLS)
      const formData = new FormData();
      formData.append('file', file);
      formData.append('path', path);

      const response = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('Upload error:', error);
        return null;
      }

      const data = await response.json();
      return { url: data.url, path: data.path };
    } catch (error) {
      console.error('Upload error:', error);
      return null;
    }
  };

  const handleFiles = async (files: FileList) => {
    if (!productSlug) return;

    setUploading(true);
    setUploadProgress(0);

    const validFiles = Array.from(files).filter((f) => {
      const ext = f.name.split('.').pop()?.toLowerCase();
      return ['jpg', 'jpeg', 'png', 'webp', 'avif'].includes(ext || '') && f.size <= 5 * 1024 * 1024;
    });

    const newImages: string[] = [];

    for (let i = 0; i < validFiles.length; i++) {
      const result = await uploadFile(validFiles[i], images.length + i);
      if (result) {
        newImages.push(result.url);
      }
      setUploadProgress(Math.round(((i + 1) / validFiles.length) * 100));
    }

    const updated = [...images, ...newImages];
    setImages(updated);
    onImagesChange(updated);
    setUploading(false);
    setUploadProgress(0);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    onImagesChange(updated);
  };

  return (
    <div className="space-y-3">
      {/* Drop Zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-gray-300 hover:border-[#1A8D42] rounded-xl p-8 text-center cursor-pointer transition-colors bg-gray-50 hover:bg-[#1A8D42]/5"
      >
        <span className="material-symbols-outlined text-gray-400 text-[40px] block mb-2">cloud_upload</span>
        <p className="text-[13px] font-semibold text-gray-600">
          Click to upload or drag images here
        </p>
        <p className="text-[11px] text-gray-400 mt-1">
          Yahan images ghaseeto ya click karo (JPG, PNG, WebP - Max 5MB)
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
        />
      </div>

      {/* Upload Progress */}
      {uploading && (
        <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin flex-shrink-0" />
          <div className="flex-1">
            <p className="text-[12px] font-semibold text-blue-700">Uploading... {uploadProgress}%</p>
            <div className="w-full bg-blue-200 rounded-full h-1.5 mt-1">
              <div
                className="bg-blue-600 h-1.5 rounded-full transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Image Grid */}
      <AnimatePresence>
        {images.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-3 sm:grid-cols-4 gap-3"
          >
            {images.map((url, index) => (
              <motion.div
                key={url}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative aspect-square rounded-xl overflow-hidden border-2 border-gray-200 group"
              >
                <Image
                  src={url}
                  alt={`Product image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="150px"
                />
                {/* Primary badge */}
                {index === 0 && (
                  <span className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-[#1A8D42] text-white text-[9px] font-bold rounded">
                    PRIMARY
                  </span>
                )}
                {/* Delete button */}
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-1.5 right-1.5 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span className="material-symbols-outlined text-[14px]">close</span>
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
