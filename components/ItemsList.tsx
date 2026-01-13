
import React from 'react';
import { SaleItem } from '../types';

interface ItemsListProps {
  items: SaleItem[];
}

export const ItemsList: React.FC<ItemsListProps> = ({ items }) => {
  return (
    <div className="w-[60%] bg-white border border-[#e2e8e4] rounded-2xl shadow-sm flex flex-col overflow-hidden">
      <div className="p-6 border-b border-[#e2e8e4] bg-[#f8faf9]">
        <h3 className="text-2xl font-black text-[#1a2e26] tracking-tight">PRODUTOS NFC-E</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] font-bold uppercase tracking-wider text-emerald-800/50">
              <th className="pb-4">Item</th>
              <th className="pb-4">Produto</th>
              <th className="pb-4 text-right">Qtd</th>
              <th className="pb-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f4f2]">
            {items.map((item, idx) => (
              <tr key={item.id} className="group hover:bg-[#fcfdfc] transition-colors">
                <td className="py-4 align-top w-12">
                   <div className="h-6 w-6 flex flex-col justify-center space-y-0.5 opacity-30">
                     <div className="h-[2px] w-full bg-black"></div>
                     <div className="h-[2px] w-full bg-black"></div>
                     <div className="h-[2px] w-full bg-black"></div>
                     <div className="h-[2px] w-full bg-black"></div>
                   </div>
                </td>
                <td className="py-4 align-top">
                  <p className="font-bold text-lg text-[#1a2e26] leading-tight">{item.product.name}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-[9px] font-black bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">{item.product.unit}</span>
                    <span className="text-xs font-medium text-emerald-600/60">R$ {item.product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                </td>
                <td className="py-4 align-top text-right font-mono font-bold text-[#2d5a4c]">
                  {item.quantity.toLocaleString('pt-BR', { minimumFractionDigits: 3 })}
                </td>
                <td className="py-4 align-top text-right font-black text-xl text-[#2d5a4c]">
                  R$ {item.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6 bg-[#f8faf9] border-t border-[#e2e8e4]">
        <div className="flex justify-between items-center text-xs font-bold text-emerald-800/50 uppercase tracking-widest">
          <span>Volume Total de Itens</span>
          <span className="text-2xl text-[#1a2e26]">{items.reduce((acc, i) => acc + (i.product.unit === 'UN' ? i.quantity : 1), 0)} <span className="text-xs font-bold uppercase">Unid</span></span>
        </div>
      </div>
    </div>
  );
};
