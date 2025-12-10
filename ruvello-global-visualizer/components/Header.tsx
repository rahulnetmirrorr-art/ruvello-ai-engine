import React from 'react';
import { Gem } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-charcoal text-white py-6 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gold rounded-full">
            <Gem className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-wide">Ruvello Global</h1>
            <p className="text-xs text-gray-400 tracking-widest uppercase">AI Interior Visualizer</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#" className="hover:text-gold transition-colors">Catalog</a>
          <a href="#" className="hover:text-gold transition-colors">About</a>
          <a href="#" className="hover:text-gold transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  );
};