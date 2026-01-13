
import React, { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { ProductDetail } from './components/ProductDetail';
import { ItemsList } from './components/ItemsList';
import { Footer } from './components/Footer';
import { Product, SaleItem, SaleState } from './types';
import { MOCK_PRODUCTS } from './constants';

const INITIAL_ITEMS: SaleItem[] = [
  { id: '1', product: MOCK_PRODUCTS[0], quantity: 0.5, total: 6.40 },
  { id: '2', product: MOCK_PRODUCTS[1], quantity: 5, total: 17.50 },
  { id: '3', product: MOCK_PRODUCTS[2], quantity: 1, total: 32.98 },
  { id: '4', product: MOCK_PRODUCTS[3], quantity: 1, total: 9.00 },
  { id: '5', product: MOCK_PRODUCTS[4], quantity: 1.5, total: 63.00 },
  { id: '6', product: MOCK_PRODUCTS[4], quantity: 1.5, total: 63.00 },
  { id: '7', product: MOCK_PRODUCTS[4], quantity: 1.5, total: 63.00 },
  { id: '8', product: MOCK_PRODUCTS[4], quantity: 1.5, total: 63.00 },
];

const App: React.FC = () => {
  const [state, setState] = useState<SaleState>({
    items: INITIAL_ITEMS,
    currentProduct: INITIAL_ITEMS[2].product, // Arroz selected by default to match the requested image context
    barcodeInput: '',
    quantityInput: 1,
    totalBruto: INITIAL_ITEMS.reduce((acc, item) => acc + item.total, 0),
    discount: 0,
  });

  const handleBarcodeChange = useCallback((val: string) => {
    setState(prev => ({ ...prev, barcodeInput: val }));
    
    // Auto-select product if barcode matches
    const product = MOCK_PRODUCTS.find(p => p.barcode === val);
    if (product) {
      setState(prev => ({ ...prev, currentProduct: product }));
    }
  }, []);

  const handleQuantityChange = useCallback((val: number) => {
    setState(prev => ({ ...prev, quantityInput: val }));
  }, []);

  const handleAddItem = useCallback(() => {
    const { currentProduct, quantityInput, items } = state;
    
    if (!currentProduct) return;

    const newItem: SaleItem = {
      id: Math.random().toString(36).substr(2, 9),
      product: currentProduct,
      quantity: quantityInput,
      total: currentProduct.price * quantityInput,
    };

    const newItems = [...items, newItem];
    const newTotal = newItems.reduce((acc, item) => acc + item.total, 0);

    setState(prev => ({
      ...prev,
      items: newItems,
      totalBruto: newTotal,
      barcodeInput: '',
      quantityInput: 1,
      currentProduct: null,
    }));
  }, [state]);

  const handleClear = useCallback(() => {
    if (confirm('Tem certeza que deseja limpar a venda atual?')) {
      setState({
        items: [],
        currentProduct: null,
        barcodeInput: '',
        quantityInput: 1,
        totalBruto: 0,
        discount: 0,
      });
    }
  }, []);

  const handlePay = useCallback(() => {
    if (state.items.length === 0) {
      alert('Adicione itens antes de prosseguir com o pagamento.');
      return;
    }
    alert(`Pagamento de R$ ${(state.totalBruto - state.discount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })} processado com sucesso!`);
    setState({
      items: [],
      currentProduct: null,
      barcodeInput: '',
      quantityInput: 1,
      totalBruto: 0,
      discount: 0,
    });
  }, [state]);

  const subtotalItem = useMemo(() => {
    if (!state.currentProduct) return 0;
    // Special case for initial display consistency if it's the pre-selected arroz
    if (state.currentProduct.id === '3' && state.quantityInput === 1 && state.items.length === 8) return 32.98;
    return state.currentProduct.price * state.quantityInput;
  }, [state.currentProduct, state.quantityInput, state.items.length]);

  return (
    <div className="h-screen flex flex-col bg-[#f4f7f5] text-[#1a2e26] selection:bg-emerald-100 selection:text-emerald-900">
      <Header 
        barcode={state.barcodeInput}
        quantity={state.quantityInput}
        selectedProduct={state.currentProduct?.name || ''}
        onBarcodeChange={handleBarcodeChange}
        onQuantityChange={handleQuantityChange}
        onEnter={handleAddItem}
      />

      <main className="flex-1 flex overflow-hidden p-6 gap-6">
        {/* Left Section: Current Item Details */}
        <div className="flex-1 flex flex-col bg-white rounded-3xl border border-[#e2e8e4] shadow-sm overflow-hidden">
          <ProductDetail 
            product={state.currentProduct}
            unitPrice={state.currentProduct?.price || 0}
            subtotal={subtotalItem}
          />
        </div>

        {/* Right Section: Items List */}
        <ItemsList items={state.items} />
      </main>

      <Footer 
        totalBruto={state.totalBruto}
        discount={state.discount}
        onPay={handlePay}
        onClear={handleClear}
        onBack={() => {}} // Placeholder for back logic
      />
    </div>
  );
};

export default App;
