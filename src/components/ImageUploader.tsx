import React, { useRef, useState } from 'react';
import { Camera, Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface ImageUploaderProps {
  onImageSelect: (base64: string) => void;
  isAnalyzing: boolean;
}

export default function ImageUploader({ onImageSelect, isAnalyzing }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        onImageSelect(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div
            key="upload-area"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative group"
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              ref={fileInputRef}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "w-full h-64 border-2 border-dashed border-emerald-200 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all hover:border-emerald-400 hover:bg-emerald-50/50",
                isAnalyzing && "pointer-events-none opacity-50"
              )}
            >
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Camera className="w-8 h-8 text-emerald-600" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-gray-800">Scan Nutrition Label</p>
                <p className="text-sm text-gray-500">Upload or take a photo of the food label</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white border border-emerald-100 rounded-full text-sm font-medium text-emerald-700 shadow-sm group-hover:shadow-md transition-all">
                <Upload className="w-4 h-4" />
                Select Image
              </div>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="preview-area"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-video bg-gray-100"
          >
            <img
              src={preview}
              alt="Label Preview"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              {isAnalyzing && (
                <div className="bg-white/90 backdrop-blur-sm px-6 py-4 rounded-2xl flex items-center gap-3 shadow-2xl">
                  <Loader2 className="w-6 h-6 text-emerald-600 animate-spin" />
                  <span className="font-semibold text-emerald-900">Analyzing Nutrition...</span>
                </div>
              )}
            </div>

            {!isAnalyzing && (
              <button
                onClick={clearImage}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:text-red-500 hover:bg-white transition-all shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
