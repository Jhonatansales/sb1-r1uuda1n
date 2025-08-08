import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Flame } from 'lucide-react';
import { RECIPES } from '../utils/constants';

interface MobileRecipeCarouselProps {
  className?: string;
}

export default function MobileRecipeCarousel({ className = '' }: MobileRecipeCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Get 3 random recipes for the carousel
  const carouselRecipes = RECIPES.slice(0, 3);
  
  const nextRecipe = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselRecipes.length);
  };
  
  const prevRecipe = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselRecipes.length) % carouselRecipes.length);
  };

  const openRecipeModal = (recipe: any) => {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50';
    modal.innerHTML = `
      <div class="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold text-gray-800">${recipe.title}</h3>
          <button class="close-modal text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>
        <img src="${recipe.image}" alt="${recipe.title}" class="w-full h-32 object-cover rounded-lg mb-4">
        <div class="flex items-center gap-2 mb-3">
          <span class="px-2 py-1 rounded-full text-xs font-medium ${
            recipe.category === 'doces' 
              ? 'bg-pink-100 text-pink-600' 
              : 'bg-orange-100 text-orange-600'
          }">
            ${recipe.category === 'doces' ? 'Doce' : 'Salgado'}
          </span>
          <span class="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium capitalize">
            ${recipe.subcategory}
          </span>
        </div>
        <p class="text-gray-600 mb-3 text-sm">${recipe.description}</p>
        <div class="flex items-center justify-between mb-4 text-xs text-gray-500">
          <span>Por: ${recipe.author}</span>
          <div>
            <span class="mr-2">⏱️ ${recipe.prepTime}</span>
            <span>🔥 ${recipe.cookTime}</span>
          </div>
        </div>
        <div class="mb-4">
          <h4 class="font-bold text-sm mb-2">Ingredientes:</h4>
          <ul class="list-disc list-inside space-y-1 text-xs">
            ${recipe.ingredients.map((ingredient: string) => `<li class="text-gray-600">${ingredient}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h4 class="font-bold text-sm mb-2">Modo de Preparo:</h4>
          <p class="text-gray-600 leading-relaxed text-xs">${recipe.instructions}</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeModal = () => document.body.removeChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal || (e.target as HTMLElement).classList.contains('close-modal')) {
        closeModal();
      }
    });
  };

  return (
    <div className={`md:hidden bg-gradient-to-r from-red-50 to-orange-50 py-8 ${className}`}>
      <div className="px-4">
        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
          Receitas para Inspirar
        </h3>
        
        <div className="relative">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="h-40 overflow-hidden">
              <img 
                src={carouselRecipes[currentIndex].image} 
                alt={carouselRecipes[currentIndex].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  carouselRecipes[currentIndex].category === 'doces' 
                    ? 'bg-pink-100 text-pink-600' 
                    : 'bg-orange-100 text-orange-600'
                }`}>
                  {carouselRecipes[currentIndex].category === 'doces' ? 'Doce' : 'Salgado'}
                </span>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium capitalize">
                  {carouselRecipes[currentIndex].subcategory}
                </span>
              </div>
              <h4 className="font-bold text-gray-800 mb-2 text-sm">
                {carouselRecipes[currentIndex].title}
              </h4>
              <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                {carouselRecipes[currentIndex].description}
              </p>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-500">
                  Por: {carouselRecipes[currentIndex].author}
                </span>
                <div className="flex items-center text-xs text-gray-500">
                  <Clock size={12} className="mr-1" />
                  <span className="mr-2">{carouselRecipes[currentIndex].prepTime}</span>
                  <Flame size={12} className="mr-1" />
                  <span>{carouselRecipes[currentIndex].cookTime}</span>
                </div>
              </div>
              <button 
                onClick={() => openRecipeModal(carouselRecipes[currentIndex])}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors duration-200"
              >
                Ver Receita
              </button>
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button
            onClick={prevRecipe}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all duration-200"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={nextRecipe}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all duration-200"
          >
            <ChevronRight size={16} />
          </button>
        </div>
        
        {/* Dots Indicator */}
        <div className="flex justify-center mt-4 space-x-2">
          {carouselRecipes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentIndex 
                  ? 'bg-red-600 scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}