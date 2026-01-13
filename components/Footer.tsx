
import React, { useEffect, useState } from 'react';

interface FooterProps {
  totalBruto: number;
  discount: number;
  onPay: () => void;
  onClear: () => void;
  onBack: () => void;
}

export const Footer: React.FC<FooterProps> = ({ totalBruto, discount, onPay, onClear, onBack }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const totalLiquido = totalBruto - discount;

  return (
    <div className="bg-white border-t-2 border-[#2d5a4c]">
      {/* Summary Row */}
      <div className="grid grid-cols-12 px-6 py-6 items-center">
        <div className="col-span-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800/50 mb-1">Total Bruto</p>
          <p className="text-4xl font-black text-[#1a2e26]">R$ {totalBruto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="col-span-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800/50 mb-1">Descontos</p>
          <p className="text-4xl font-black text-red-600">R$ {discount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>
        
        <div className="col-span-6 flex items-center justify-end space-x-6">
           <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800/50">Total Líquido</span>
              <span className="text-6xl font-black text-[#2d5a4c]">R$ {totalLiquido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
           </div>
           
           <div className="flex space-x-3">
              <button 
                onClick={onBack}
                className="flex items-center space-x-2 px-6 py-4 rounded-xl font-bold uppercase tracking-wider text-emerald-800 border border-emerald-200 hover:bg-emerald-50 transition-all shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                <span>Voltar</span>
              </button>
              <button 
                onClick={onClear}
                className="flex items-center space-x-2 px-6 py-4 rounded-xl font-bold uppercase tracking-wider text-emerald-800 border border-emerald-200 hover:bg-emerald-50 transition-all shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                </svg>
                <span>Limpar</span>
              </button>
              <button 
                onClick={onPay}
                className="flex items-center space-x-2 px-12 py-4 rounded-xl font-black uppercase tracking-[0.1em] text-white bg-[#2d5a4c] hover:bg-[#1e3d33] transition-all shadow-lg active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                  <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                </svg>
                <span>Pagar</span>
              </button>
           </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-[#1a2e26] text-emerald-100/60 px-6 py-2 flex items-center justify-between text-[11px] font-medium tracking-wide">
        <div className="flex space-x-6 items-center">
           <div className="flex items-center space-x-2">
             <div className="h-5 w-5 bg-emerald-700 rounded-full flex items-center justify-center text-[10px] font-bold text-white">JS</div>
             <span>Operador: <strong className="text-white uppercase">Jhon Smith</strong></span>
           </div>
           <div className="flex items-center space-x-2">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
             </svg>
             <span>Terminal: <strong className="text-white">CAIXA 02</strong></span>
           </div>
           <div className="flex items-center space-x-2">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
               <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
             </svg>
             <span>Loja: <strong className="text-white uppercase">Norten's Ltda</strong></span>
           </div>
        </div>
        <div className="flex items-center space-x-4">
           <span className="bg-emerald-900/50 px-3 py-0.5 rounded-full border border-emerald-800 text-emerald-400 font-mono text-xs">
              {time.toLocaleTimeString('pt-BR')}
           </span>
           <span className="font-mono text-xs">{time.toLocaleDateString('pt-BR')}</span>
        </div>
      </div>
    </div>
  );
};
