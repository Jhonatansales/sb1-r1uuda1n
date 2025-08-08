import React, { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { Product } from '../types/Product';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
  onBuyClick: (product: Product) => void;
}

export default function ProductCard({ product, onBuyClick }: ProductCardProps) {
  const [activeTab, setActiveTab] = useState('details');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [currentImage, setCurrentImage] = useState(product.image);
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();

  const getColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      black: 'bg-gray-800',
      red: 'bg-red-600',
      blue: 'bg-blue-600',
      green: 'bg-green-600'
    };
    return colorMap[color] || 'bg-gray-400';
  };

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    if (product.colorImages && product.colorImages[color]) {
      setCurrentImage(product.colorImages[color].primary);
    }
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product, selectedColor);
    
    setJustAdded(true);
    setTimeout(() => {
      setIsAdding(false);
      setJustAdded(false);
    }, 2000);
  };

  return (
    <div data-product-id={product.id} className="bg-gray-50 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl group">
      <div className="relative h-80 overflow-hidden">
        <img 
          src={currentImage} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-red-600 transition-colors duration-200">
          {product.name}
        </h3>
        <div className="text-3xl font-bold text-red-600 mb-6">
          R$ {product.price.toFixed(2)}
        </div>
        
        {/* Color Selection */}
        <div className="flex items-center space-x-2 mb-4">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => handleColorChange(color)}
              className={`w-6 h-6 rounded-full border-2 transition-all duration-200 ${getColorClass(color)} ${
                selectedColor === color 
                  ? 'border-gray-800 scale-110' 
                  : 'border-transparent hover:border-gray-400'
              }`}
            />
          ))}
        </div>
        
        <div className="flex gap-2 mb-4">
          <button 
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`flex-1 font-bold py-2 px-4 rounded-lg text-sm uppercase tracking-wide transition-all duration-300 flex items-center justify-center ${
              justAdded 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-red-600 hover:bg-red-700 text-white'
            } disabled:opacity-50`}
          >
            {justAdded ? (
              <>
                <Check size={16} className="mr-1" />
                Adicionado!
              </>
            ) : (
              <>
                <ShoppingCart size={16} className="mr-1" />
                Adicionar ao Carrinho
              </>
            )}
          </button>
          <button 
            onClick={() => onBuyClick(product)}
            className="flex-1 bg-transparent border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-bold py-2 px-4 rounded-lg text-sm uppercase tracking-wide transition-all duration-300"
          >
            Compre Agora
          </button>
        </div>
        
        {/* Product Tabs */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex mb-3">
            <button
              onClick={() => setActiveTab('details')}
              className={`flex-1 py-2 px-3 text-sm font-medium border-b-2 transition-colors duration-200 ${
                activeTab === 'details'
                  ? 'text-red-600 border-red-600'
                  : 'text-gray-600 border-transparent hover:text-red-600'
              }`}
            >
              Detalhes
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`flex-1 py-2 px-3 text-sm font-medium border-b-2 transition-colors duration-200 ${
                activeTab === 'video'
                  ? 'text-red-600 border-red-600'
                  : 'text-gray-600 border-transparent hover:text-red-600'
              }`}
            >
              Vídeo
            </button>
          </div>
          
          <div className="text-sm text-gray-600 leading-relaxed">
            {activeTab === 'details' && (
              <div>
                <p className="mb-2">{product.description}</p>
                {product.dimensions && (
                  <p className="mb-1"><strong>Tamanho:</strong> {product.dimensions}</p>
                )}
                {product.temperature && (
                  <p><strong>Temperatura:</strong> {product.temperature}</p>
                )}
              </div>
            )}
            {activeTab === 'video' && (
              <div>
                {product.videoUrl ? (
                  <iframe
                    src={product.videoUrl}
                    width="100%"
                    height="150"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="rounded-lg pointer-events-none"
                    style={{ pointerEvents: 'none' }}
                  ></iframe>
                ) : (
                  <p>Vídeo demonstrativo disponível em breve.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}