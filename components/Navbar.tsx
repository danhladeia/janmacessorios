
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES_LIST } from '../constants';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartOpen }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full top-0 z-[100] bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center group-hover:bg-pink-200 transition-colors">
              <span className="text-pink-500 font-serif text-xl font-bold">J</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-800 leading-tight">Janmily <span className="text-pink-400">Acessórios</span></h1>
              <p className="text-[10px] text-gray-400 tracking-widest uppercase font-semibold">Prata 925 legítima</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isActive('/') ? 'bg-pink-400 text-white' : 'text-gray-600 hover:bg-pink-50'}`}
            >
              Início
            </Link>
            {CATEGORIES_LIST.map(cat => (
              <Link 
                key={cat.id} 
                to={`/${cat.id}`} 
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isActive(`/${cat.id}`) ? 'bg-pink-400 text-white' : 'text-gray-600 hover:bg-pink-50'}`}
              >
                {cat.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onCartOpen}
              className="relative p-2 text-gray-600 hover:text-pink-400 transition-colors"
            >
              <i className="fas fa-shopping-bag text-2xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-400 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-pink-400 transition-colors"
            >
              <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-screen border-t' : 'max-h-0'}`}>
        <div className="bg-white py-4 px-4 flex flex-col gap-2">
          <Link 
            to="/" 
            onClick={() => setMobileMenuOpen(false)}
            className={`px-4 py-3 rounded-xl text-sm font-medium ${isActive('/') ? 'bg-pink-50 text-pink-500' : 'text-gray-600'}`}
          >
            Início
          </Link>
          {CATEGORIES_LIST.map(cat => (
            <Link 
              key={cat.id} 
              to={`/${cat.id}`} 
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-medium ${isActive(`/${cat.id}`) ? 'bg-pink-50 text-pink-500' : 'text-gray-600'}`}
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
