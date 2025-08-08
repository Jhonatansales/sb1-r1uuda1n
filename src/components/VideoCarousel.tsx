import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { PRODUCTS } from '../utils/constants';

export default function VideoCarousel() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  
  // Get all products with videos
  const productsWithVideos = PRODUCTS.filter(p => p.videoUrl);
  
  if (productsWithVideos.length === 0) {
    return null;
  }
  
  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % productsWithVideos.length);
  };
  
  const prevVideo = () => {
    setCurrentVideoIndex((prev) => (prev - 1 + productsWithVideos.length) % productsWithVideos.length);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Veja Nossos Produtos em Ação
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubra como é fácil usar as formas de silicone Utilar no seu dia a dia
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Video Display */}
            <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={productsWithVideos[currentVideoIndex].videoUrl}
                width="100%"
                height="100%"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                className="rounded-lg pointer-events-none"
                style={{ pointerEvents: 'none' }}
              ></iframe>
            </div>
            
            {/* Navigation Arrows */}
            {productsWithVideos.length > 1 && (
              <>
                <button
                  onClick={prevVideo}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextVideo}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>
          
          {/* Video Info */}
          <div className="mt-8 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              {productsWithVideos[currentVideoIndex].name}
            </h3>
            <p className="text-gray-600 text-lg mb-4 max-w-2xl mx-auto">
              {productsWithVideos[currentVideoIndex].description}
            </p>
            <div className="text-3xl font-bold text-red-600 mb-6">
              R$ {productsWithVideos[currentVideoIndex].price.toFixed(2)}
            </div>
          </div>
          
          {/* Video Thumbnails/Indicators */}
          {productsWithVideos.length > 1 && (
            <div className="flex justify-center mt-8 space-x-4 overflow-x-auto pb-4">
              {productsWithVideos.map((product, index) => (
                <button
                  key={product.id}
                  onClick={() => setCurrentVideoIndex(index)}
                  className={`flex-shrink-0 relative group transition-all duration-300 ${
                    index === currentVideoIndex 
                      ? 'ring-4 ring-red-600 scale-105' 
                      : 'hover:scale-105 hover:ring-2 hover:ring-gray-300'
                  }`}
                >
                  <div className="w-32 h-20 bg-gray-200 rounded-lg overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                      <Play size={20} className="text-white" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2 text-center max-w-32 truncate">
                    {product.name}
                  </p>
                </button>
              ))}
            </div>
          )}
          
          {/* Dots Indicator */}
          {productsWithVideos.length > 1 && (
            <div className="flex justify-center mt-6 space-x-3">
              {productsWithVideos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentVideoIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentVideoIndex 
                      ? 'bg-red-600 scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}