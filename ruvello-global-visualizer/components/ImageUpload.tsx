import React, { useCallback, useState } from 'react';
import { Upload, X, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE_MB } from '../constants';

interface ImageUploadProps {
  onImageSelected: (file: File) => void;
  onClear: () => void;
  currentImagePreview: string | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, onClear, currentImagePreview }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): boolean => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setError("Invalid file type. Please upload JPG, PNG, or WebP.");
      return false;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`File size exceeds ${MAX_FILE_SIZE_MB}MB.`);
      return false;
    }
    setError(null);
    return true;
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        onImageSelected(file);
      }
    }
  }, [onImageSelected]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        onImageSelected(file);
      }
    }
  };

  if (currentImagePreview) {
    return (
      <div className="relative w-full h-64 md:h-80 bg-gray-100 rounded-lg overflow-hidden border-2 border-gold shadow-md group">
        <img 
          src={currentImagePreview} 
          alt="Original Room" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button 
            onClick={onClear}
            className="bg-white/90 text-red-600 px-4 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-white transition-all shadow-lg transform hover:scale-105"
          >
            <X className="w-4 h-4" /> Remove Image
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div 
        className={`relative w-full h-64 border-2 border-dashed rounded-lg transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden
          ${dragActive ? 'border-gold bg-gold/5' : 'border-gray-300 bg-white hover:border-gold/50 hover:bg-gray-50'}`}
        onDragEnter={handleDrag} 
        onDragLeave={handleDrag} 
        onDragOver={handleDrag} 
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
          onChange={handleChange}
          accept={ALLOWED_FILE_TYPES.join(',')}
        />
        
        <div className="flex flex-col items-center p-6 text-center">
          <div className="w-16 h-16 bg-luxury-cream rounded-full flex items-center justify-center mb-4 text-gold">
            {dragActive ? <Upload className="w-8 h-8 animate-bounce" /> : <ImageIcon className="w-8 h-8" />}
          </div>
          <h3 className="font-serif text-xl font-medium text-charcoal mb-2">Upload Room Photo</h3>
          <p className="text-gray-500 text-sm max-w-xs mb-4">
            Drag and drop your image here, or click to browse.
          </p>
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            JPG, PNG, WebP (Max {MAX_FILE_SIZE_MB}MB)
          </p>
        </div>
      </div>
      
      {error && (
        <div className="mt-3 flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded border border-red-100">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
