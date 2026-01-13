
import React, { useState } from 'react';
import { COLORS } from '../constants';

interface HeaderProps {
  barcode: string;
  quantity: number;
  selectedProduct: string;
  onBarcodeChange: (val: string) => void;
  onQuantityChange: (val: number) => void;
  onEnter: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  barcode, 
  quantity, 
  selectedProduct, 
  onBarcodeChange, 
  onQuantityChange,
  onEnter
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const shortcuts = [
    { key: 'F1', label: 'Ajuda' },
    { key: 'F2', label: 'Consultar' },
    { key: 'F3', label: 'Desconto' },
    { key: 'F4', label: 'Cliente' },
    { key: 'F5', label: 'Finalizar' },
    { key: 'F12', label: 'Cancelar' },
  ];

  return (
    <>
      <header className="grid grid-cols-12 gap-4 px-6 py-4 bg-white border-b border-[#e2e8e4] shadow-sm items-center">
        <div className="col-span-1 flex items-center">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-2 hover:bg-[#f0f4f2] rounded-lg transition-colors text-[#2d5a4c] group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <div className="col-span-3">
          <label className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 mb-1 block">Cód. Barras</label>
          <div className="relative">
            <input 
              type="text" 
              value={barcode}
              onChange={(e) => onBarcodeChange(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onEnter()}
              placeholder="Leia o código"
              className="w-full bg-[#f8faf9] border border-[#e2e8e4] rounded-lg px-4 py-3 text-lg font-mono focus:ring-2 focus:ring-[#2d5a4c] outline-none transition-all"
              autoFocus
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2d5a4c] opacity-50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm2 2V5h1v1H5zM3 13a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3zm2 2v-1h1v1H5zM13 3a1 1 0 00-1 1v3a1 1 0 001 1h3a1 1 0 001-1V4a1 1 0 00-1-1h-3zm1 2v1h1V5h-1z" clipRule="evenodd" />
                <path d="M11 4a1 1 0 10-2 0v1a1 1 0 002 0V4zM10 7a1 1 0 011 1v1h2a1 1 0 110 2h-3a1 1 0 01-1-1V8a1 1 0 011-1zM16 9a1 1 0 100 2 1 1 0 000-2zM9 13a1 1 0 011-1h1a1 1 0 110 2H10a1 1 0 01-1-1zM13 13a1 1 0 100 2h3a1 1 0 100-2h-3z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="col-span-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 mb-1 block">Quantidade</label>
          <div className="flex items-center">
             <input 
              type="number" 
              value={quantity}
              onChange={(e) => onQuantityChange(Number(e.target.value))}
              className="w-full bg-[#f8faf9] border border-[#e2e8e4] rounded-lg px-4 py-3 text-lg font-bold focus:ring-2 focus:ring-[#2d5a4c] outline-none transition-all"
            />
          </div>
        </div>

        <div className="col-span-6">
          <label className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 mb-1 block">Produto Selecionado</label>
          <div className="w-full bg-[#f8faf9] border border-[#e2e8e4] rounded-lg px-4 py-3 text-lg font-semibold text-[#2d5a4c] truncate">
            {selectedProduct || 'Aguardando item...'}
          </div>
        </div>
      </header>

      {/* Side Menu / Shortcut Drawer */}
      <div 
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-[#1a2e26]/30 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        
        {/* Drawer Content */}
        <div 
          className={`absolute left-0 top-0 h-full w-80 bg-white shadow-2xl transition-transform duration-300 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-black text-[#1a2e26] uppercase tracking-tighter">Atalhos do Sistema</h3>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-1 hover:bg-[#f0f4f2] rounded-full text-[#2d5a4c] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 space-y-2">
              {shortcuts.map((s) => (
                <div 
                  key={s.key} 
                  className="flex items-center p-4 rounded-xl border border-[#e2e8e4] hover:bg-[#ecf3f0] hover:border-[#2d5a4c]/30 transition-all group cursor-default"
                >
                  <span className="w-12 h-8 flex items-center justify-center bg-[#2d5a4c] text-white font-black rounded-lg text-sm shadow-sm group-hover:scale-110 transition-transform">
                    {s.key}
                  </span>
                  <span className="ml-4 font-bold text-[#1a2e26] uppercase tracking-wide">
                    {s.label}
                  </span>
                </div>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-[#e2e8e4]">
              <p className="text-[10px] font-bold text-emerald-800/40 uppercase tracking-[0.2em] text-center">
                Elegant POS v1.0.4
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
