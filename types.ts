
export interface Product {
  id: string;
  barcode: string;
  name: string;
  description?: string;
  price: number;
  imageUrl: string;
  unit: string;
}

export interface SaleItem {
  id: string;
  product: Product;
  quantity: number;
  total: number;
}

export interface SaleState {
  items: SaleItem[];
  currentProduct: Product | null;
  barcodeInput: string;
  quantityInput: number;
  totalBruto: number;
  discount: number;
}
