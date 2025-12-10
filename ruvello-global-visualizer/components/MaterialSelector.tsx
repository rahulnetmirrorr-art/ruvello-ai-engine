import React from 'react';
import { Stone, StoneCategory, Surface } from '../types';
import { STONE_DATA, SURFACES_LIST } from '../constants';
import { Check, ChevronDown } from 'lucide-react';

interface MaterialSelectorProps {
  selectedCategory: StoneCategory;
  selectedStoneId: string;
  selectedSurfaces: Surface[];
  onCategoryChange: (category: StoneCategory) => void;
  onStoneChange: (stoneId: string) => void;
  onSurfaceToggle: (surface: Surface) => void;
}

export const MaterialSelector: React.FC<MaterialSelectorProps> = ({
  selectedCategory,
  selectedStoneId,
  selectedSurfaces,
  onCategoryChange,
  onStoneChange,
  onSurfaceToggle
}) => {
  const filteredStones = STONE_DATA.filter(stone => stone.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category Selection */}
      <div className="space-y-3">
        <h3 className="font-serif text-lg font-semibold text-charcoal border-l-4 border-gold pl-3">
          1. Select Material Category
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {Object.values(StoneCategory).map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`py-3 px-2 rounded-md text-sm font-medium transition-all duration-200 border
                ${selectedCategory === category 
                  ? 'bg-charcoal text-white border-charcoal shadow-md' 
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gold/50 hover:bg-luxury-cream'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Stone Dropdown */}
      <div className="space-y-3">
        <h3 className="font-serif text-lg font-semibold text-charcoal border-l-4 border-gold pl-3">
          2. Choose Specific Stone
        </h3>
        <div className="relative">
          <select
            value={selectedStoneId}
            onChange={(e) => onStoneChange(e.target.value)}
            className="w-full appearance-none bg-white border border-gray-300 text-charcoal py-3 px-4 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-shadow cursor-pointer font-medium"
          >
            {filteredStones.map((stone) => (
              <option key={stone.id} value={stone.id}>
                {stone.name}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Surface Selection */}
      <div className="space-y-3">
        <h3 className="font-serif text-lg font-semibold text-charcoal border-l-4 border-gold pl-3">
          3. Apply to Surfaces
        </h3>
        <p className="text-sm text-gray-500 mb-2">Select one or more surfaces to visualize.</p>
        <div className="grid grid-cols-2 gap-3">
          {SURFACES_LIST.map((surface) => {
            const isSelected = selectedSurfaces.includes(surface);
            return (
              <button
                key={surface}
                onClick={() => onSurfaceToggle(surface)}
                className={`flex items-center justify-between px-4 py-3 rounded-md border transition-all duration-200 text-sm
                  ${isSelected 
                    ? 'bg-gold/10 border-gold text-charcoal font-semibold shadow-sm' 
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
              >
                <span>{surface}</span>
                {isSelected && <Check className="w-4 h-4 text-gold" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
