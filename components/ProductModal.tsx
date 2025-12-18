
import React from 'react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-4xl rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors"
        >
          <i className="fas fa-times"></i>
        </button>

        {/* Gallery */}
        <div className="w-full md:w-1/2 h-[40vh] md:h-auto bg-gray-50 flex items-center justify-center p-8">
          <img 
            src={product.img} 
            alt={product.name} 
            className="max-h-full max-w-full object-contain drop-shadow-2xl"
          />
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col max-h-[60vh] md:max-h-none overflow-y-auto">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-pink-50 text-pink-400 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
              {product.category}
            </span>
            <h2 className="text-3xl font-serif text-gray-900 mb-4">{product.name}</h2>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-yellow-400 text-xs">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className={`fas fa-star ${i >= Math.floor(product.rating) ? 'text-gray-200' : ''}`}></i>
                ))}
              </div>
              <span className="text-xs text-gray-400 font-semibold">{product.reviews} avaliações</span>
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-4xl font-bold text-gray-900">
                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
              <span className="text-sm text-gray-400">ou 3x de {(product.price / 3).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>

            <div className="space-y-6 text-gray-600 leading-relaxed mb-8">
              <p>
                {product.description || "Esta peça exclusiva é fabricada em Prata 925 legítima, garantindo brilho duradouro e hipoalergênicos de alta qualidade. Design atemporal para complementar qualquer look com elegância."}
              </p>
              
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm">
                  <i className="fas fa-check-circle text-green-500"></i>
                  Garantia vitalícia da autenticidade da prata
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <i className="fas fa-check-circle text-green-500"></i>
                  Hipoalergênico e Nickel-free
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <i className="fas fa-check-circle text-green-500"></i>
                  Acompanha embalagem para presente
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-auto flex gap-4">
            <button 
              onClick={() => { onAddToCart(product); onClose(); }}
              className="flex-grow bg-pink-400 text-white font-bold py-4 rounded-2xl shadow-xl shadow-pink-100 flex items-center justify-center gap-3 hover:bg-pink-500 transition-all active:scale-95"
            >
              <i className="fas fa-shopping-bag"></i>
              ADICIONAR À SACOLA
            </button>
          </div>
          
          <div className="mt-6 p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <div className="flex items-center gap-3 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <i className="fas fa-shield-alt text-pink-300"></i>
              Compra 100% Segura
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
