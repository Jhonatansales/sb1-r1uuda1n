import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import VideoCarousel from './components/VideoCarousel';
import ContentSection from './components/ContentSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Modal from './components/Modal';
import SupportPages from './components/SupportPages';
import { CartProvider } from './hooks/useCart';
import { PRODUCTS } from './utils/constants';
import { Product } from './types/Product';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'checkout' | 'support'>('home');
  const [currentSection, setCurrentSection] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modal, setModal] = useState<{ isOpen: boolean; title: string; message: string }>({
    isOpen: false,
    title: '',
    message: ''
  });

  const handleNavigate = (section: string) => {
    if (['faq', 'shipping', 'returns', 'warranty', 'contact'].includes(section)) {
      setCurrentView('support');
      setCurrentSection(section);
    } else {
      setCurrentView('home');
      setCurrentSection(section);
    }
  };

  const handleBuyClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('checkout');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setCurrentSection('home');
    setSelectedProduct(null);
  };

  const handleOrderComplete = (title: string, message: string) => {
    setModal({ isOpen: true, title, message });
  };

  const closeModal = () => {
    setModal({ isOpen: false, title: '', message: '' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(`${sectionId}-section`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (currentView === 'checkout' && selectedProduct) {
    return (
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Checkout
            product={selectedProduct}
            onBack={handleBackToHome}
            onOrderComplete={handleOrderComplete}
          />
          <Modal
            isOpen={modal.isOpen}
            onClose={closeModal}
            title={modal.title}
            message={modal.message}
          />
        </div>
      </CartProvider>
    );
  }

  if (currentView === 'support') {
    return (
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <SupportPages
            currentPage={currentSection}
            onBack={handleBackToHome}
          />
        </div>
      </CartProvider>
    );
  }

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header onNavigate={handleNavigate} onCartOpen={() => setIsCartOpen(true)} />
        
        {currentSection === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <VideoCarousel />
          </>
        )}
        
        {(currentSection === 'products' || currentSection === 'home') && (
          <section id="products-section" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">
                  Nossos Produtos
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Formas de silicone premium para transformar sua experiência na cozinha
                </p>
              </div>
              <ProductGrid products={PRODUCTS} onBuyClick={handleBuyClick} />
            </div>
          </section>
        )}
        
        {(currentSection === 'recipes' || currentSection === 'faq' || currentSection === 'testimonials' || currentSection === 'home') && (
          <ContentSection />
        )}
        
        {(currentSection === 'testimonials' || currentSection === 'home') && (
          <TestimonialsSection />
        )}
        
        <Footer onNavigate={handleNavigate} />
        
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onCheckout={handleBuyClick}
        />
        
        <Modal
          isOpen={modal.isOpen}
          onClose={closeModal}
          title={modal.title}
          message={modal.message}
        />
      </div>
    </CartProvider>
  );
}

export default App;