import { useState } from 'react';
import { useCart } from './hooks/useCart';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import FilterBar   from './components/FilterBar';
import ProductGrid from './components/ProductGrid';
import CartSidebar from './components/CartSidebar';
import Footer      from './components/Footer';

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const cart = useCart();

  const scrollToShop = () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="grain" />

      <Navbar cartCount={cart.count} onCartOpen={cart.open} />

      <Hero onShopClick={scrollToShop} />

      <FilterBar active={activeFilter} onChange={setActiveFilter} />

      <ProductGrid activeFilter={activeFilter} onAdd={cart.add} />

      <Footer />

      <CartSidebar
        isOpen={cart.isOpen}
        onClose={cart.close}
        items={cart.items}
        subtotal={cart.subtotal}
        onIncrement={cart.increment}
        onDecrement={cart.decrement}
        onRemove={cart.remove}
      />
    </>
  );
}
