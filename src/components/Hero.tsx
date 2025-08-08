import React from 'react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section 
      className="relative h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage: 'url(https://assets-persist.lovart.ai/agent_images/e033d12e-ccb8-4fc5-a570-ce334688a77c.png)'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            A Revolução na sua Cozinha Chegou
          </h1>
          <p className="text-xl mb-8 leading-relaxed text-gray-100">
            Formas de silicone Utilar para Airfryer, forno e congelador. Prepare receitas incríveis sem sujidade, 
            desenforme com perfeição e aproveite mais o seu tempo.
          </p>
          <button 
            onClick={() => onNavigate('products')}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg uppercase tracking-wide transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
          >
            Conhecer os Produtos
          </button>
        </div>
      </div>
    </section>
  );
}