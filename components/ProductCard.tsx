
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-gray-100">
      {/* Image Area */}
      <div className="relative aspect-square overflow-hidden cursor-pointer bg-gray-50" onClick={onClick}>
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-pink-400 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
            {product.badge}
          </span>
        )}
        <img 
          src={product.img} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=500&q=80'; }}
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Quick Add Overlay */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(); }}
            className="w-full bg-white text-gray-900 font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 hover:bg-pink-400 hover:text-white transition-colors"
          >
            <i className="fas fa-plus text-xs"></i>
            ADICIONAR
          </button>
        </div>
      </div>

      {/* Info Area */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-yellow-400 text-[10px]">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`fas fa-star ${i >= Math.floor(product.rating) ? 'text-gray-200' : ''}`}></i>
            ))}
          </div>
          <span className="text-[10px] text-gray-400 font-semibold">({product.reviews})</span>
        </div>
        
        <h3 
          className="text-gray-800 font-medium text-sm mb-3 line-clamp-2 min-h-[40px] cursor-pointer hover:text-pink-400 transition-colors"
          onClick={onClick}
        >
          {product.name}
        </h3>
        
        <div className="mt-auto flex items-center justify-between">
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Preço</p>
            <div className="flex items-center gap-2">
               <p className="text-xl font-bold text-gray-900">
                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </p>
              {product.oldPrice && (
                <p className="text-xs text-gray-400 line-through">
                  {product.oldPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </p>
              )}
            </div>
          </div>
          <button 
            onClick={onClick}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-200 text-gray-400 hover:border-pink-300 hover:text-pink-400 transition-all"
          >
            <i className="fas fa-expand text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
