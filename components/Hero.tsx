
import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="w-full lg:w-1/2 z-10 text-center lg:text-left">
            <div className="inline-block px-4 py-2 bg-pink-50 border border-pink-100 rounded-full mb-6">
              <span className="text-pink-500 text-xs font-bold tracking-widest uppercase">Lançamento Coleção 2025</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-gray-900 leading-[1.1] mb-6">
              Joias que contam <br /> 
              <span className="text-pink-400 italic">a sua história.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Descubra o brilho eterno da Prata 925 legítima. Peças desenhadas para realçar sua beleza natural em cada detalhe.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Link 
                to="/conjuntos" 
                className="px-10 py-4 bg-gray-900 text-white rounded-full font-bold shadow-2xl shadow-gray-200 hover:bg-gray-800 transition-all active:scale-95"
              >
                VER COLEÇÃO
              </Link>
              <a 
                href="#categories" 
                className="px-10 py-4 bg-white border-2 border-gray-100 text-gray-600 rounded-full font-bold hover:border-pink-200 hover:text-pink-500 transition-all active:scale-95"
              >
                NAVEGAR
              </a>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-gray-900">5k+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Clientes Felizes</span>
              </div>
              <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-bold text-gray-900">925</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Prata Legítima</span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-pink-100 rounded-[60px] rotate-6 transform -z-10 animate-pulse"></div>
              <div className="absolute inset-0 bg-pink-50 rounded-[60px] -rotate-3 transform -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80" 
                alt="Model wearing Janmily Jewelry" 
                className="w-full h-full object-cover rounded-[60px] shadow-2xl"
              />
              
              {/* Floating badges */}
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce">
                <i className="fas fa-heart text-pink-400 text-2xl"></i>
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <i className="fas fa-truck text-green-500"></i>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Frete Grátis</p>
                    <p className="text-[10px] text-gray-400">Para toda a região</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
