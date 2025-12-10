import React from 'react';
import { Download, Maximize2, RefreshCw } from 'lucide-react';

interface PreviewSectionProps {
  originalImagePreview: string | null;
  generatedImage: string | null;
  isLoading: boolean;
}

export const PreviewSection: React.FC<PreviewSectionProps> = ({
  originalImagePreview,
  generatedImage,
  isLoading
}) => {
  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `ruvello-design-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (!originalImagePreview) {
    return (
      <div className="h-full min-h-[400px] bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <Maximize2 className="w-8 h-8 text-gray-300" />
        </div>
        <h3 className="font-serif text-2xl text-charcoal mb-2">Visualization Preview</h3>
        <p className="text-gray-400 max-w-sm">
          Upload an image and select your stone preferences to see the AI-generated preview here.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
        <h3 className="font-serif text-lg font-bold text-charcoal">
          {generatedImage ? "Generated Result" : "Original Preview"}
        </h3>
        {generatedImage && !isLoading && (
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 text-xs font-medium bg-gray-100 hover:bg-gray-200 text-charcoal px-3 py-1.5 rounded-full transition-colors"
          >
            <Download className="w-3 h-3" /> Download
          </button>
        )}
      </div>
      
      <div className="relative flex-grow bg-luxury-cream overflow-hidden flex items-center justify-center">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 z-20 backdrop-blur-sm">
            <div className="w-16 h-16 border-4 border-gold/30 border-t-gold rounded-full animate-spin mb-4"></div>
            <h4 className="font-serif text-xl text-charcoal animate-pulse">Designing your space...</h4>
            <p className="text-sm text-gray-500 mt-2">Analyzing surfaces and applying texture</p>
          </div>
        ) : null}

        {generatedImage ? (
          <img 
            src={generatedImage} 
            alt="AI Generated Design" 
            className="w-full h-full object-contain"
          />
        ) : (
          <img 
            src={originalImagePreview} 
            alt="Original" 
            className="w-full h-full object-contain opacity-90"
          />
        )}
      </div>
      
      {generatedImage && (
        <div className="bg-charcoal text-white text-xs py-2 px-4 text-center">
          AI Generated Preview - Textures and lighting are simulated
        </div>
      )}
    </div>
  );
};