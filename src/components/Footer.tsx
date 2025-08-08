import React, { useState } from 'react';
import { Facebook, Instagram, Youtube, Send } from 'lucide-react';

interface FooterProps {
  onNavigate?: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h4 className="text-2xl font-bold mb-6">Utilar</h4>
            <p className="text-gray-300 leading-relaxed">
              Transformando sua experiência na cozinha com utensílios de silicone de alta qualidade.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors duration-200">
                <Youtube size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors duration-200">
                <Send size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">Produtos</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors duration-200">
                  Formas Retangulares
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors duration-200">
                  Formas Redondas
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors duration-200">
                  Formas Bundt
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors duration-200">
                  Formas de Gelo
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors duration-200">
                  Acessórios
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">Suporte</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => onNavigate?.('faq')}
                  className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                >
                  Perguntas Frequentes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('shipping')}
                  className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                >
                  Política de Envio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('returns')}
                  className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                >
                  Política de Devolução
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('warranty')}
                  className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                >
                  Garantia
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('contact')}
                  className="text-gray-300 hover:text-red-400 transition-colors duration-200"
                >
                  Contacte-nos
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">Newsletter</h4>
            <p className="text-gray-300 mb-4">
              Subscreva para receber receitas exclusivas e promoções especiais.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu e-mail"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all duration-200"
                required
              />
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg uppercase tracking-wide transition-colors duration-200"
              >
                Subscrever
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Utilar. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}