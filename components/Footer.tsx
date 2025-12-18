
import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES_LIST, WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <span className="text-pink-400 font-serif text-xl font-bold">J</span>
              </div>
              <h2 className="text-xl font-bold">Janmily <span className="text-pink-400">Acessórios</span></h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Especialistas em acessórios em prata 925 legítima. Levando elegância, brilho e sofisticação para os seus melhores momentos.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/janmily_acessorios" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pink-400 transition-all">
                <i className="fab fa-instagram text-lg"></i>
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-500 transition-all">
                <i className="fab fa-whatsapp text-lg"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Categorias</h3>
            <ul className="space-y-4">
              {CATEGORIES_LIST.slice(0, 5).map(cat => (
                <li key={cat.id}>
                  <Link to={`/${cat.id}`} className="text-gray-400 hover:text-pink-400 transition-colors text-sm">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Ajuda</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm">Garantia da Prata</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm">Cuidados com as Joias</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm">Envio e Entregas</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm">Trocas e Devoluções</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Atendimento</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <p className="flex items-center gap-3">
                <i className="fas fa-map-marker-alt text-pink-400"></i>
                São João do Pacuí - MG
              </p>
              <p className="flex items-center gap-3">
                <i className="fas fa-phone-alt text-pink-400"></i>
                (38) 99923-5946
              </p>
              <p className="flex items-center gap-3">
                <i className="fas fa-envelope text-pink-400"></i>
                contato@janmily.com.br
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Janmily Acessórios. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <i className="fab fa-cc-visa text-2xl text-gray-600"></i>
            <i className="fab fa-cc-mastercard text-2xl text-gray-600"></i>
            <i className="fab fa-pix text-2xl text-gray-600"></i>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
