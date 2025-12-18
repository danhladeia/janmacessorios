
import React from 'react';
import { CartItem } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, delta: number) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, items, onRemove, onUpdateQty }) => {
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    const text = `Olá Janmily Acessórios! Gostaria de fazer um pedido:\n\n` + 
      items.map(item => `• ${item.name} (${item.quantity}x) - R$ ${(item.price * item.quantity).toFixed(2)}`).join('\n') +
      `\n\nTotal: R$ ${total.toFixed(2)}\n\nComo posso proceder com o pagamento?`;
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[201] shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="p-6 border-b flex items-center justify-between">
          <div className="flex items-center gap-3">
            <i className="fas fa-shopping-bag text-2xl text-pink-400"></i>
            <h2 className="text-xl font-bold text-gray-800">Seu Carrinho</h2>
            <span className="bg-gray-100 text-gray-500 text-xs font-bold px-2 py-1 rounded-md">{items.length}</span>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
            <i className="fas fa-times text-2xl"></i>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-shopping-cart text-4xl text-gray-200"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Sacola Vazia</h3>
              <p className="text-gray-500 max-w-[240px]">Parece que você ainda não escolheu suas peças favoritas.</p>
              <button 
                onClick={onClose} 
                className="mt-8 px-8 py-3 bg-pink-400 text-white rounded-full font-bold shadow-lg shadow-pink-100 hover:bg-pink-500 transition-all"
              >
                COMEÇAR COMPRAS
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 group">
                  <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-sm font-bold text-gray-800 leading-tight">{item.name}</h4>
                      <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-400 transition-colors">
                        <i className="fas fa-trash-alt text-xs"></i>
                      </button>
                    </div>
                    <p className="text-pink-500 font-bold text-sm mb-3">
                      {item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-lg overflow-hidden h-8">
                        <button 
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="px-2 h-full bg-gray-50 hover:bg-gray-100 transition-colors text-xs text-gray-500"
                        >
                          <i className="fas fa-minus"></i>
                        </button>
                        <span className="px-3 text-xs font-bold text-gray-700">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="px-2 h-full bg-gray-50 hover:bg-gray-100 transition-colors text-xs text-gray-500"
                        >
                          <i className="fas fa-plus"></i>
                        </button>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t bg-gray-50">
            <div className="flex items-center justify-between mb-6">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="text-2xl font-bold text-gray-900">
                {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-green-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-green-100 flex items-center justify-center gap-3 hover:bg-green-600 transition-all active:scale-95"
            >
              <i className="fab fa-whatsapp text-xl"></i>
              FINALIZAR PELO WHATSAPP
            </button>
            <p className="text-center text-[10px] text-gray-400 mt-4 uppercase font-bold tracking-widest">
              Compra segura com suporte via chat
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
