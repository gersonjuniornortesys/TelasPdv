
import React from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product | null;
  unitPrice: number;
  subtotal: number;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, unitPrice, subtotal }) => {
  if (!product) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center opacity-30 text-[#2d5a4c]">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v16m8-8H4" />
        </svg>
        <p className="text-xl font-medium uppercase tracking-widest">Aguardando Produto</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col p-10 space-y-8 overflow-hidden bg-[#ecf3f0]">
      {/* Header Badge */}
      <div className="flex">
        <span className="bg-[#2d5a4c] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
          Registro de Venda
        </span>
      </div>

      {/* Product Titles */}
      <div className="space-y-1">
        <h2 className="text-5xl font-black text-[#1a2e26] uppercase tracking-tight leading-none">
          {product.name}
        </h2>
        <p className="text-3xl font-bold text-[#6d8a7f] uppercase tracking-tighter">
          {product.description}
        </p>
      </div>

      {/* Information Cards */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-[#d1ded8] shadow-sm">
          <p className="text-xs font-black uppercase tracking-[0.15em] text-[#2d5a4c]/60 mb-2">Preço Unitário</p>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-[#2d5a4c]">R$</span>
            <span className="text-4xl font-black text-[#2d5a4c]">
              {unitPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
        
        <div className="bg-[#2d5a4c] p-6 rounded-2xl shadow-lg border border-[#23473c]">
          <p className="text-xs font-black uppercase tracking-[0.15em] text-white/60 mb-2">Subtotal Item</p>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white">R$</span>
            <span className="text-4xl font-black text-white">
              {subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Product Image Frame */}
      <div className="flex-1 relative mt-2 bg-white rounded-3xl border border-[#d1ded8] overflow-hidden flex items-center justify-center p-12 shadow-inner group">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="max-w-full max-h-full object-contain transform transition-all duration-1000 group-hover:scale-105 drop-shadow-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#ecf3f0]/20 to-transparent pointer-events-none" />
      </div>
    </div>
  );
};
