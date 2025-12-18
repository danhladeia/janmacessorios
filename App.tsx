
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import ProductModal from './components/ProductModal';
import { PRODUCTS, CATEGORIES_LIST } from './constants';
import { Product, CartItem } from './types';

// Grid layout for displaying products
const ProductGrid: React.FC<{ 
  products: Product[]; 
  onProductClick: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  title: string;
  subtitle?: string;
}> = ({ products, onProductClick, onAddToCart, title, subtitle }) => (
  <section className="py-20 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="mb-12">
        <h2 className="text-3xl font-serif text-gray-900 mb-2">{title}</h2>
        {subtitle && <p className="text-gray-500 text-sm">{subtitle}</p>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map(p => (
          <ProductCard 
            key={p.id} 
            product={p} 
            onClick={() => onProductClick(p)}
            onAddToCart={() => onAddToCart(p)}
          />
        ))}
      </div>
    </div>
  </section>
);

// Dynamic page for specific categories
const CategoryPage: React.FC<{ 
  onProductClick: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}> = ({ onProductClick, onAddToCart }) => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = CATEGORIES_LIST.find(c => c.id === categoryId);
  const products = PRODUCTS.filter(p => p.category === categoryId);

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-16">
          <h1 className="text-5xl font-serif text-gray-900 mb-4">{category?.label || 'Coleção'}</h1>
          <p className="text-gray-500">Explore nossa seleção exclusiva em prata 925 legítima.</p>
        </div>
        
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onClick={() => onProductClick(p)}
                onAddToCart={() => onAddToCart(p)}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
            <div className="flex flex-col items-center">
              <i className="fas fa-sparkles text-4xl text-pink-200 mb-4"></i>
              <p className="text-gray-400">Em breve novos modelos aqui.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main landing page content
const HomePage: React.FC<{
  onProductClick: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}> = ({ onProductClick, onAddToCart }) => (
  <>
    <Hero />
    <section id="categories" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-gray-900 mb-4">Explore nossas Joias</h2>
          <p className="text-gray-400 text-sm tracking-widest uppercase font-bold">Peças em Prata 925 Legitima</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES_LIST.map(c => (
            <Link 
              key={c.id} 
              to={`/${c.id}`} 
              className="group p-8 bg-gray-50 rounded-[32px] flex flex-col items-center justify-center hover:bg-pink-50 border border-transparent hover:border-pink-100 transition-all duration-300"
            >
              <i className={`fas ${c.icon} text-4xl text-pink-300 mb-6 group-hover:scale-110 group-hover:text-pink-400 transition-transform`}></i>
              <span className="font-bold text-gray-800 tracking-tight">{c.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
    <ProductGrid 
      title="Destaques da Semana" 
      subtitle="As joias mais amadas pela nossa comunidade."
      products={PRODUCTS.slice(0, 4)} 
      onProductClick={onProductClick}
      onAddToCart={onAddToCart}
    />
  </>
);

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('janmily_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Persistence for cart data
  useEffect(() => {
    localStorage.setItem('janmily_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)} onCartOpen={() => setIsCartOpen(true)} />
        
        <Routes>
          <Route path="/" element={<HomePage onProductClick={setSelectedProduct} onAddToCart={addToCart} />} />
          <Route path="/:categoryId" element={<CategoryPage onProductClick={setSelectedProduct} onAddToCart={addToCart} />} />
        </Routes>

        <Footer />

        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cart} 
          onRemove={removeFromCart} 
          onUpdateQty={updateQuantity} 
        />

        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onAddToCart={addToCart} 
          />
        )}
      </div>
    </Router>
  );
};

export default App;
