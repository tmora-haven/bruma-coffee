import { useState, useCallback, useEffect } from 'react';

export function useCart() {
  const [items, setItems]     = useState([]);
  const [isOpen, setIsOpen]   = useState(false);

  const count    = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  const add = useCallback((product) => {
    setItems(prev => {
      const found = prev.find(i => i.product.id === product.id);
      if (found) return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { product, qty: 1 }];
    });
  }, []);

  const increment = useCallback((id) => {
    setItems(prev => prev.map(i => i.product.id === id ? { ...i, qty: i.qty + 1 } : i));
  }, []);

  const decrement = useCallback((id) => {
    setItems(prev => {
      const item = prev.find(i => i.product.id === id);
      if (item?.qty === 1) return prev.filter(i => i.product.id !== id);
      return prev.map(i => i.product.id === id ? { ...i, qty: i.qty - 1 } : i);
    });
  }, []);

  const remove = useCallback((id) => {
    setItems(prev => prev.filter(i => i.product.id !== id));
  }, []);

  const open  = useCallback(() => setIsOpen(true),  []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return { items, count, subtotal, isOpen, add, increment, decrement, remove, open, close };
}
