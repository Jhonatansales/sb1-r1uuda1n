import React, { useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../hooks/useCart';

interface HeaderProps {
  onNavigate: (section: string) => void;
  onCartOpen: () => void;
}

export default function Header({ onNavigate, onCartOpen }: HeaderProps) {
  const { getCartItemsCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cartItemsCount = getCartItemsCount();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileNavigation = (section: string) => {
    onNavigate(section);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="flex justify-between items-center">
            <div 
              className="text-3xl font-bold cursor-pointer"
              onClick={() => handleMobileNavigation('home')}
            >
              <span className="text-red-600">Util</span>
              <span className="text-gray-800">ar</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <ul className="flex space-x-8">
                <li>
                  <button 
                    onClick={() => onNavigate('products')}
                    className="text-gray-700 hover:text-red-600 font-medium text-lg transition-colors duration-200"
                  >
                    Produtos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('recipes')}
                    className="text-gray-700 hover:text-red-600 font-medium text-lg transition-colors duration-200"
                  >
                    Receitas
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('faq')}
                    className="text-gray-700 hover:text-red-600 font-medium text-lg transition-colors duration-200"
                  >
                    Dúvidas
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('testimonials')}
                    className="text-gray-700 hover:text-red-600 font-medium text-lg transition-colors duration-200"
                  >
                    Depoimentos
                  </button>
                </li>
              </ul>
              <button 
                onClick={onCartOpen}
                className="relative text-gray-700 hover:text-red-600 transition-colors duration-200"
              >
                <ShoppingCart size={24} />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </nav>

            {/* Mobile Navigation */}
            <div className="md:hidden flex items-center space-x-4">
              <button 
                onClick={onCartOpen}
                className="relative text-gray-700 hover:text-red-600 transition-colors duration-200"
              >
                <ShoppingCart size={24} />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>
              <button 
                onClick={toggleMobileMenu}
                className="text-gray-700 hover:text-red-600 transition-colors duration-200"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={toggleMobileMenu}>
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Menu</h2>
                <button 
                  onClick={toggleMobileMenu}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              
              <nav className="space-y-6">
                <button 
                  onClick={() => handleMobileNavigation('home')}
                  className="block w-full text-left text-lg font-medium text-gray-700 hover:text-red-600 py-3 border-b border-gray-100 transition-colors duration-200"
                >
                  Início
                </button>
                <button 
                  onClick={() => handleMobileNavigation('products')}
                  className="block w-full text-left text-lg font-medium text-gray-700 hover:text-red-600 py-3 border-b border-gray-100 transition-colors duration-200"
                >
                  Produtos
                </button>
                <button 
                  onClick={() => handleMobileNavigation('recipes')}
                  className="block w-full text-left text-lg font-medium text-gray-700 hover:text-red-600 py-3 border-b border-gray-100 transition-colors duration-200"
                >
                  Receitas para se Inspirar
                </button>
                <button 
                  onClick={() => handleMobileNavigation('testimonials')}
                  className="block w-full text-left text-lg font-medium text-gray-700 hover:text-red-600 py-3 border-b border-gray-100 transition-colors duration-200"
                >
                  Feedbacks de Clientes
                </button>
                <button 
                  onClick={() => handleMobileNavigation('faq')}
                  className="block w-full text-left text-lg font-medium text-gray-700 hover:text-red-600 py-3 border-b border-gray-100 transition-colors duration-200"
                >
                  Dúvidas e Dicas
                </button>
                <button 
                  onClick={() => {
                    onCartOpen();
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-lg font-medium text-gray-700 hover:text-red-600 py-3 border-b border-gray-100 transition-colors duration-200 flex items-center justify-between"
                >
                  Carrinho de Compras
                  {cartItemsCount > 0 && (
                    <span className="bg-red-600 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center">
                      {cartItemsCount}
                    </span>
                  )}
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
}