
import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    barcode: '7891234567890',
    name: 'Pão Francês',
    description: 'Kg fresquinho',
    price: 12.80,
    unit: 'KG',
    imageUrl: 'https://picsum.photos/seed/bread/400/400'
  },
  {
    id: '2',
    barcode: '7894561234567',
    name: 'Água mineral 500ml',
    description: 'Sem gás',
    price: 3.50,
    unit: 'UN',
    imageUrl: 'https://picsum.photos/seed/water/400/400'
  },
  {
    id: '3',
    barcode: '7890000000008',
    name: 'Arroz Tio Jorge 5kg',
    description: '5kg Tipo 1',
    price: 32.98,
    unit: 'UN',
    imageUrl: 'https://carrefourbrfood.vtexassets.com/arquivos/ids/55805803/arroz-tipo-1-tio-jorge-5kg-1.jpg?v=637892549284400000'
  },
  {
    id: '4',
    barcode: '7897897897891',
    name: 'Refrigerante 2L',
    description: 'Cola Gelada',
    price: 9.00,
    unit: 'UN',
    imageUrl: 'https://picsum.photos/seed/soda/400/400'
  },
  {
    id: '5',
    barcode: '7896543210987',
    name: 'Contra Filé',
    description: 'Carne Bovina',
    price: 42.00,
    unit: 'KG',
    imageUrl: 'https://picsum.photos/seed/meat/400/400'
  }
];

export const COLORS = {
  bg: 'bg-[#f4f7f5]',
  surface: 'bg-white',
  primary: 'text-[#2d5a4c]',
  accent: 'bg-[#2d5a4c]',
  accentHover: 'hover:bg-[#3d7564]',
  border: 'border-[#e2e8e4]',
  muted: 'text-[#6d8a7f]',
  card: 'bg-[#ecf3f0]',
  textDark: 'text-[#1a2e26]'
};
