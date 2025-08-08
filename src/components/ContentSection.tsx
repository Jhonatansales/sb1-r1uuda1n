import React, { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { RECIPES, TESTIMONIALS, FAQS } from '../utils/constants';

export default function ContentSection() {
  const [activeTab, setActiveTab] = useState('recipes');
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);
  const [recipeFilter, setRecipeFilter] = useState<'all' | 'doces' | 'salgados'>('all');
  const [recipeSubFilter, setRecipeSubFilter] = useState<string>('all');

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" size={16} className="fill-yellow-400 text-yellow-400 opacity-50" />);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} size={16} className="text-gray-300" />);
    }

    return stars;
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Conteúdo de Valor
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubra como aproveitar ao máximo os seus produtos Utilar
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12 border-b border-gray-200">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <button
              onClick={() => setActiveTab('recipes')}
              className={`relative pb-4 px-4 md:px-8 py-3 text-base md:text-lg font-bold rounded-t-xl transition-all duration-300 transform hover:scale-105 ${
                activeTab === 'recipes'
                  ? 'text-white bg-gradient-to-r from-red-600 to-red-700 shadow-lg border-b-4 border-red-800'
                  : 'text-gray-700 bg-white hover:bg-red-50 hover:text-red-600 border-b-2 border-transparent hover:border-red-300 shadow-md'
              }`}
            >
              <span className="relative z-10 block md:inline">🍰</span>
              <span className="hidden sm:inline">Receitas para se Inspirar</span>
              <span className="sm:hidden">Receitas</span>
              {activeTab === 'recipes' && (
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 rounded-t-xl opacity-90"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`relative pb-4 px-4 md:px-8 py-3 text-base md:text-lg font-bold rounded-t-xl transition-all duration-300 transform hover:scale-105 ${
                activeTab === 'faq'
                  ? 'text-white bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg border-b-4 border-blue-800'
                  : 'text-gray-700 bg-white hover:bg-blue-50 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-300 shadow-md'
              }`}
            >
              <span className="relative z-10 block md:inline">❓</span>
              <span className="hidden sm:inline">Dúvidas e Dicas</span>
              <span className="sm:hidden">Dúvidas</span>
              {activeTab === 'faq' && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-xl opacity-90"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('testimonials')}
              className={`relative pb-4 px-4 md:px-8 py-3 text-base md:text-lg font-bold rounded-t-xl transition-all duration-300 transform hover:scale-105 ${
                activeTab === 'testimonials'
                  ? 'text-white bg-gradient-to-r from-green-600 to-green-700 shadow-lg border-b-4 border-green-800'
                  : 'text-gray-700 bg-white hover:bg-green-50 hover:text-green-600 border-b-2 border-transparent hover:border-green-300 shadow-md'
              }`}
            >
              <span className="relative z-10 block md:inline">⭐</span>
              <span className="hidden sm:inline">Feedbacks de Clientes</span>
              <span className="sm:hidden">Feedbacks</span>
              {activeTab === 'testimonials' && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 rounded-t-xl opacity-90"></div>
              )}
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'recipes' && (
          <div>
            {/* Recipe Filters */}
            <div className="mb-8">
              <div className="flex flex-wrap justify-center gap-4 mb-4">
                <button
                  onClick={() => {
                    setRecipeFilter('all');
                    setRecipeSubFilter('all');
                  }}
                  className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                    recipeFilter === 'all'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Todas as Receitas
                </button>
                <button
                  onClick={() => {
                    setRecipeFilter('doces');
                    setRecipeSubFilter('all');
                  }}
                  className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                    recipeFilter === 'doces'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Doces
                </button>
                <button
                  onClick={() => {
                    setRecipeFilter('salgados');
                    setRecipeSubFilter('all');
                  }}
                  className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                    recipeFilter === 'salgados'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Salgados
                </button>
              </div>
              
              {/* Sub-category filters */}
              {recipeFilter !== 'all' && (
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    onClick={() => setRecipeSubFilter('all')}
                    className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                      recipeSubFilter === 'all'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Todos
                  </button>
                  {recipeFilter === 'doces' && (
                    <>
                      <button
                        onClick={() => setRecipeSubFilter('bolos')}
                        className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                          recipeSubFilter === 'bolos'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Bolos
                      </button>
                      <button
                        onClick={() => setRecipeSubFilter('tortas')}
                        className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                          recipeSubFilter === 'tortas'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Tortas
                      </button>
                      <button
                        onClick={() => setRecipeSubFilter('sobremesas')}
                        className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                          recipeSubFilter === 'sobremesas'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Sobremesas
                      </button>
                    </>
                  )}
                  {recipeFilter === 'salgados' && (
                    <>
                      <button
                        onClick={() => setRecipeSubFilter('paes')}
                        className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                          recipeSubFilter === 'paes'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Pães
                      </button>
                      <button
                        onClick={() => setRecipeSubFilter('tortas')}
                        className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                          recipeSubFilter === 'tortas'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Tortas
                      </button>
                      <button
                        onClick={() => setRecipeSubFilter('salgadinhos')}
                        className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                          recipeSubFilter === 'salgadinhos'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Salgadinhos
                      </button>
                      <button
                        onClick={() => setRecipeSubFilter('massas')}
                        className={`px-4 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                          recipeSubFilter === 'massas'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Massas
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {RECIPES
                .filter(recipe => {
                  if (recipeFilter === 'all') return true;
                  if (recipeFilter !== recipe.category) return false;
                  if (recipeSubFilter === 'all') return true;
                  return recipe.subcategory === recipeSubFilter;
                })
                .map((recipe) => (
                <div key={recipe.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={recipe.image} 
                      alt={recipe.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        recipe.category === 'doces' 
                          ? 'bg-pink-100 text-pink-600' 
                          : 'bg-orange-100 text-orange-600'
                      }`}>
                        {recipe.category === 'doces' ? 'Doce' : 'Salgado'}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium capitalize">
                        {recipe.subcategory}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-3">{recipe.title}</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">{recipe.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm text-gray-500">Por: {recipe.author}</p>
                      <div className="text-xs text-gray-500">
                        <span className="mr-2">⏱️ {recipe.prepTime}</span>
                        <span>🔥 {recipe.cookTime}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        // Create modal with recipe details
                        const modal = document.createElement('div');
                        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50';
                        modal.innerHTML = `
                          <div class="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                            <div class="flex justify-between items-center mb-6">
                              <h3 class="text-2xl font-bold text-gray-800">${recipe.title}</h3>
                              <button class="close-modal text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                            </div>
                            <img src="${recipe.image}" alt="${recipe.title}" class="w-full h-48 object-cover rounded-lg mb-6">
                            <div class="flex items-center gap-2 mb-4">
                              <span class="px-3 py-1 rounded-full text-sm font-medium ${
                                recipe.category === 'doces' 
                                  ? 'bg-pink-100 text-pink-600' 
                                  : 'bg-orange-100 text-orange-600'
                              }">
                                ${recipe.category === 'doces' ? 'Doce' : 'Salgado'}
                              </span>
                              <span class="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium capitalize">
                                ${recipe.subcategory}
                              </span>
                            </div>
                            <p class="text-gray-600 mb-4">${recipe.description}</p>
                            <div class="flex items-center justify-between mb-6">
                              <p class="text-sm text-gray-500">Por: ${recipe.author}</p>
                              <div class="text-sm text-gray-500">
                                <span class="mr-4">⏱️ Preparo: ${recipe.prepTime}</span>
                                <span>🔥 Cozimento: ${recipe.cookTime}</span>
                              </div>
                            </div>
                            <div class="mb-6">
                              <h4 class="font-bold text-lg mb-3">Ingredientes:</h4>
                              <ul class="list-disc list-inside space-y-1">
                                ${recipe.ingredients.map(ingredient => `<li class="text-gray-600">${ingredient}</li>`).join('')}
                              </ul>
                            </div>
                            <div>
                              <h4 class="font-bold text-lg mb-3">Modo de Preparo:</h4>
                              <p class="text-gray-600 leading-relaxed">${recipe.instructions}</p>
                            </div>
                          </div>
                        `;
                        document.body.appendChild(modal);
                        
                        // Close modal functionality
                        const closeModal = () => document.body.removeChild(modal);
                        modal.addEventListener('click', (e) => {
                          if (e.target === modal || e.target.classList.contains('close-modal')) {
                            closeModal();
                          }
                        });
                      }}
                      className="w-full bg-transparent border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-bold py-2 px-6 rounded-lg transition-all duration-300"
                    >
                      Ver Receita Completa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="max-w-4xl mx-auto">
            {FAQS.map((faq) => (
              <div key={faq.id} className="mb-6 border-b border-gray-200 pb-6">
                <button
                  onClick={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}
                  className="w-full flex justify-between items-center text-left py-4 hover:text-red-600 transition-colors duration-200"
                >
                  <span className="text-lg font-medium text-gray-800">{faq.question}</span>
                  <ChevronDown 
                    size={24} 
                    className={`text-gray-400 transition-transform duration-200 ${
                      openFAQ === faq.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFAQ === faq.id && (
                  <div className="mt-4 text-gray-600 leading-relaxed">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div>
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-800 mb-4">O que nossos clientes dizem</h3>
              <p className="text-xl text-gray-600">Depoimentos reais de quem já usa nossos produtos</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-xl shadow-lg p-8 relative hover:shadow-xl transition-shadow duration-300">
                <div className="absolute top-6 left-6 text-6xl text-red-600 opacity-20 font-serif">"</div>
                <div className="relative z-10">
                  <p className="text-gray-700 mb-6 leading-relaxed italic">{testimonial.content}</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800 mb-1">{testimonial.name}</h5>
                      <div className="flex">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}