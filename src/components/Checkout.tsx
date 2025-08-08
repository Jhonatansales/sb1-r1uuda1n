import React, { useState } from 'react';
import { ArrowLeft, CreditCard, ChevronLeft, ChevronRight, Play, Zap, Truck, Shield, Tag, Check } from 'lucide-react';
import { Product, ShippingOption, CheckoutFormData } from '../types/Product';
import { calculateShipping, processPayment, sendOrderNotification } from '../utils/api';
import { PRODUCTS } from '../utils/constants';
import LoadingSpinner from './LoadingSpinner';
import MercadoPagoCheckout from './MercadoPagoCheckout';

interface CheckoutProps {
  product: Product;
  onBack: () => void;
  onOrderComplete: (title: string, message: string) => void;
}

export default function Checkout({ product, onBack, onOrderComplete }: CheckoutProps) {
  const [recommendedProducts, setRecommendedProducts] = useState(
    PRODUCTS.filter(p => p.id !== product.id).slice(0, 3)
  );
  const [selectedRecommended, setSelectedRecommended] = useState<Product[]>([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  
  // Get all products with videos
  const productsWithVideos = PRODUCTS.filter(p => p.videoUrl);
  
  const [formData, setFormData] = useState<CheckoutFormData>({
    fullname: '',
    email: '',
    cpf: '',
    address: '',
    cep: ''
  });
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [selectedShipping, setSelectedShipping] = useState<ShippingOption | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card'>('pix');
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [showMercadoPago, setShowMercadoPago] = useState(false);
  const [pixData, setPixData] = useState<{ qr_code_base64: string; qr_code: string; id: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCalculateShipping = async () => {
    const cep = formData.cep.replace(/\D/g, '');
    if (cep.length !== 8) {
      onOrderComplete('Erro', 'Por favor, insira um CEP válido com 8 dígitos.');
      return;
    }

    setIsCalculatingShipping(true);
    setShippingOptions([]);
    setSelectedShipping(null);

    try {
      const options = await calculateShipping(cep, product.price);
      setShippingOptions(options);
    } catch (error) {
      onOrderComplete('Erro no Frete', `Não foi possível calcular o frete para o CEP ${cep}.`);
    } finally {
      setIsCalculatingShipping(false);
    }
  };

  const handleMercadoPagoPayment = () => {
    // Validar dados obrigatórios
    const requiredFields: (keyof CheckoutFormData)[] = ['fullname', 'email', 'cpf', 'address'];
    for (const field of requiredFields) {
      if (!formData[field]) {
        onOrderComplete('Erro', 'Por favor, preencha todos os dados para continuar.');
        return;
      }
    }

    if (!selectedShipping) {
      onOrderComplete('Erro', 'Por favor, selecione uma opção de frete.');
      return;
    }

    setShowMercadoPago(true);
  };

  const handleProcessPayment = async () => {
    const requiredFields: (keyof CheckoutFormData)[] = ['fullname', 'email', 'cpf', 'address'];
    for (const field of requiredFields) {
      if (!formData[field]) {
        onOrderComplete('Erro', 'Por favor, preencha todos os dados para continuar.');
        return;
      }
    }

    if (!selectedShipping) {
      onOrderComplete('Erro', 'Por favor, selecione uma opção de frete.');
      return;
    }

    setIsProcessingPayment(true);
    
    // Calculate total with recommended products
    const recommendedTotal = selectedRecommended.reduce((sum, p) => sum + (p.price * 0.8), 0);
    const finalTotal = total + recommendedTotal;

    if (paymentMethod === 'pix') {
      try {
        // Simulating PIX payment for demo (since backend won't be available on Netlify)
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const mockPixData = {
          id: 'demo_pix_' + Date.now(),
          status: 'pending',
          qr_code_base64: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
          qr_code: 'demo_pix_code_for_testing_purposes_only'
        };
        
        setPixData(mockPixData);
        
        // Simulate payment approval after 10 seconds for demo
        setTimeout(() => {
          onOrderComplete('Pagamento PIX Aprovado! (DEMO)', 'Este é um pagamento de demonstração. Em produção, o PIX seria processado pelo Mercado Pago.');
        }, 10000);

      } catch (error) {
        console.error('Erro na simulação do PIX:', error);
        onOrderComplete('Erro no PIX', 'Erro na simulação do pagamento PIX.');
      } finally {
        setIsProcessingPayment(false);
      }
    } else {
      // Para cartão de crédito, simula processamento
      setIsProcessingPayment(false);
      onOrderComplete('Demo Mode', 'Em produção, o pagamento seria processado pelo Mercado Pago. Use o botão "Pagar com Cartão" para a versão completa.');
    }
  };

  const copyPixCode = () => {
    if (pixData?.qr_code) {
      navigator.clipboard.writeText(pixData.qr_code);
      const button = document.getElementById('copy-pix-button');
      if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>Copiado!';
        setTimeout(() => {
          button.innerHTML = originalText;
        }, 2000);
      }
    }
  };

  const subtotal = product.price;
  const recommendedSubtotal = selectedRecommended.reduce((sum, p) => sum + (p.price * 0.8), 0);
  const shippingCost = selectedShipping?.price || 0;
  const total = subtotal + recommendedSubtotal + shippingCost;
  
  const toggleRecommendedProduct = (recommendedProduct: Product) => {
    setSelectedRecommended(prev => {
      const exists = prev.find(p => p.id === recommendedProduct.id);
      if (exists) {
        return prev.filter(p => p.id !== recommendedProduct.id);
      } else {
        return [...prev, recommendedProduct];
      }
    });
  };
  
  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % productsWithVideos.length);
  };
  
  const prevVideo = () => {
    setCurrentVideoIndex((prev) => (prev - 1 + productsWithVideos.length) % productsWithVideos.length);
  };

  if (showMercadoPago) {
    return (
      <MercadoPagoCheckout
        product={product}
        formData={formData}
        total={total}
        onBack={() => setShowMercadoPago(false)}
        onOrderComplete={onOrderComplete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200"
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar para a loja
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Finalize sua Compra</h1>
          <p className="text-gray-600 text-lg">Um passo simples para ter seu produto em mãos.</p>
        </div>

        <div className="space-y-8">
          {/* Dados do Cliente */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <i className="ri-user-line mr-3 text-3xl"></i>
              Seus Dados
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Nome Completo</label>
                <input 
                  type="text" 
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Digite seu nome completo"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">E-mail</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Digite seu e-mail"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">CPF</label>
                <input 
                  type="text" 
                  name="cpf"
                  value={formData.cpf}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="000.000.000-00"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Endereço Completo</label>
                <input 
                  type="text" 
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Rua, número, bairro, cidade"
                />
              </div>
            </div>
          </div>

          {/* Calculadora de Frete */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <Truck className="mr-3" size={28} />
              Calcular Frete
            </h2>
            <div className="flex items-center gap-4 mb-6">
              <input 
                type="text" 
                name="cep"
                value={formData.cep}
                onChange={handleInputChange}
                placeholder="Digite seu CEP" 
                maxLength={9}
                className="w-48 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              <button 
                onClick={handleCalculateShipping}
                disabled={isCalculatingShipping}
                className="bg-blue-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors duration-200 disabled:bg-gray-400"
              >
                {isCalculatingShipping ? 'Calculando...' : 'Calcular'}
              </button>
            </div>

            {isCalculatingShipping && <LoadingSpinner />}

            <div className="space-y-3">
              {shippingOptions.map((option, index) => (
                <div 
                  key={index}
                  onClick={() => setSelectedShipping(option)}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedShipping?.name === option.name 
                      ? 'border-blue-900 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input 
                    type="radio" 
                    name="shipping" 
                    checked={selectedShipping?.name === option.name}
                    onChange={() => setSelectedShipping(option)}
                    className="mr-4"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">{option.name}</div>
                    <div className="text-sm text-gray-600">Receba em até {option.delivery_time} dias úteis</div>
                  </div>
                  <div className="font-bold text-blue-900">R$ {option.price.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Formas de Pagamento */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <Shield className="mr-3" size={28} />
              Formas de Pagamento
            </h2>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-blue-800 text-sm">
                <i className="ri-information-line mr-2"></i>
                <strong>Importante:</strong> Para pagamento com cartão de crédito, use o botão "Pagar com Cartão" no final da página para acessar o sistema seguro do Mercado Pago.
              </p>
            </div>
            
            <div className="flex mb-6">
              <button 
                onClick={() => setPaymentMethod('pix')}
                className={`px-6 py-3 font-medium rounded-t-lg transition-all duration-200 ${
                  paymentMethod === 'pix' 
                    ? 'bg-blue-900 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                PIX
              </button>
              <button 
                onClick={() => setPaymentMethod('credit_card')}
                className={`px-6 py-3 font-medium rounded-t-lg ml-1 transition-all duration-200 ${
                  paymentMethod === 'credit_card' 
                    ? 'bg-blue-900 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Cartão de Crédito
              </button>
            </div>

            <div className="flex justify-between items-start">
              <div className="w-3/5">
                {paymentMethod === 'pix' ? (
                  <div>
                    {!pixData && !isProcessingPayment && (
                      <div>
                        <p className="mb-4 text-gray-700">Pague com PIX e receba a confirmação instantaneamente. Seu pedido será processado mais rápido!</p>
                        <p className="font-medium mb-3">Instruções:</p>
                        <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6">
                          <li>Clique no botão abaixo para gerar o PIX</li>
                          <li>Escaneie o QR Code com o aplicativo do seu banco</li>
                          <li>Confirme os dados e o valor</li>
                          <li>Seu pedido será confirmado automaticamente</li>
                        </ol>
                        <button 
                          onClick={handleProcessPayment}
                          className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center"
                        >
                          <Check className="mr-2" size={20} />
                          Gerar PIX para Pagamento
                        </button>
                      </div>
                    )}
                    
                    {isProcessingPayment && (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Gerando seu PIX...</p>
                      </div>
                    )}
                    
                    {pixData && (
                      <div className="bg-gray-50 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">PIX gerado com sucesso!</h3>
                        <p className="text-gray-600 mb-4 text-center">Escaneie o QR Code ou copie o código:</p>
                        
                        <div className="text-center mb-4">
                          <img 
                            src={`data:image/png;base64,${pixData.qr_code_base64}`} 
                            alt="QR Code PIX" 
                            className="w-48 h-48 mx-auto border-2 border-gray-200 rounded-lg"
                          />
                        </div>
                        
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Código PIX (Copia e Cola):
                          </label>
                          <div className="flex">
                            <input
                              type="text"
                              value={pixData.qr_code}
                              readOnly
                              className="flex-1 p-2 border border-gray-300 rounded-l-lg bg-gray-50 text-xs"
                            />
                            <button
                              id="copy-pix-button"
                              onClick={copyPixCode}
                              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg transition-colors duration-200 flex items-center text-sm"
                            >
                              <i className="ri-file-copy-line mr-1"></i>
                              Copiar
                            </button>
                          </div>
                        </div>
                        
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
                          <p className="text-sm text-yellow-800">
                            <i className="ri-time-line mr-1"></i>
                            Aguardando confirmação do pagamento...
                          </p>
                          <p className="text-xs text-yellow-600 mt-1">PIX válido por 30 minutos</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="mb-4 text-gray-700">Pague com cartão de crédito de forma segura e parcelada.</p>
                    
                    {/* Formulário de Cartão */}
                    <div className="space-y-4 mb-6">
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Número do Cartão</label>
                        <input 
                          type="text" 
                          placeholder="0000 0000 0000 0000"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Validade</label>
                          <input 
                            type="text" 
                            placeholder="MM/AA"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">CVV</label>
                          <input 
                            type="text" 
                            placeholder="000"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Nome no Cartão</label>
                        <input 
                          type="text" 
                          placeholder="Nome como está no cartão"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Parcelas</label>
                        <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200">
                          <option>1x de R$ {total.toFixed(2)} sem juros</option>
                          <option>2x de R$ {(total / 2).toFixed(2)} sem juros</option>
                          <option>3x de R$ {(total / 3).toFixed(2)} sem juros</option>
                          <option>4x de R$ {(total / 4).toFixed(2)} sem juros</option>
                          <option>5x de R$ {(total / 5).toFixed(2)} sem juros</option>
                          <option>6x de R$ {(total / 6).toFixed(2)} sem juros</option>
                        </select>
                      </div>
                    </div>
                    
                    <button 
                      onClick={handleProcessPayment}
                      disabled={isProcessingPayment}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center disabled:opacity-50 w-full justify-center mb-4"
                    >
                      {isProcessingPayment ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Processando...
                        </>
                      ) : (
                        <>
                          <CreditCard className="mr-2" size={20} />
                          Usar Mercado Pago
                        </>
                      )}
                    </button>
                    
                    <button 
                      onClick={handleMercadoPagoPayment}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
                    >
                      <CreditCard className="mr-2" size={20} />
                      Pagar com Cartão
                    </button>
                  </div>
                )}
              </div>
              <div className="w-1/3 text-center">
                {!pixData && (
                <img 
                  src="https://assets-persist.lovart.ai/agent_images/cd96bffc-5f5a-4b49-89c3-a03f6afe8d4d.png" 
                  alt="QR Code PIX" 
                  className="max-w-48 border border-gray-200 p-3 rounded-lg mx-auto"
                />
                )}
                <p className="mt-3 text-sm">Valor total: <strong>R$ {total.toFixed(2)}</strong></p>
              </div>
            </div>
          </div>

          {/* Sugestões de Produtos */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
              <Tag className="mr-3" size={28} />
              Aproveite mais 20% de desconto
            </h2>
            <div className="flex gap-6 overflow-x-auto pb-4">
              {recommendedProducts.map((recommendedProduct) => {
                const isSelected = selectedRecommended.find(p => p.id === recommendedProduct.id);
                const discountedPrice = recommendedProduct.price * 0.8;
                
                return (
                  <div 
                    key={recommendedProduct.id}
                    className="min-w-72 border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="h-44 flex items-center justify-center mb-4">
                      <img 
                        src={recommendedProduct.image} 
                        alt={recommendedProduct.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="font-medium mb-3 h-12 overflow-hidden">
                      {recommendedProduct.name}
                    </div>
                    <div className="flex items-center mb-4">
                      <span className="text-gray-500 line-through mr-3">R$ {recommendedProduct.price.toFixed(2)}</span>
                      <span className="font-bold text-red-600 text-lg">R$ {discountedPrice.toFixed(2)}</span>
                      <span className="bg-red-600 text-white px-2 py-1 rounded text-xs ml-3">-20%</span>
                    </div>
                    <button 
                      onClick={() => toggleRecommendedProduct(recommendedProduct)}
                      className={`w-full py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                        isSelected 
                          ? 'bg-blue-900 text-white' 
                          : 'bg-gray-100 text-blue-900 border border-blue-900 hover:bg-blue-900 hover:text-white'
                      }`}
                    >
                      {isSelected ? 'Remover' : 'Adicionar'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Vídeo no Rodapé */}
          {productsWithVideos.length > 0 && (
            <div className="bg-blue-900 text-white rounded-xl overflow-hidden">
              <div className="relative">
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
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
                
                {productsWithVideos.length > 1 && (
                  <>
                    <button
                      onClick={prevVideo}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      onClick={nextVideo}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}
                
                <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-center items-center">
                  <div className="bg-white bg-opacity-90 w-20 h-20 rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-100 hover:scale-105 transition-all duration-200">
                    <Play className="text-blue-900 ml-1" size={36} />
                  </div>
                  <h3 className="text-3xl font-bold mt-4 mb-4 text-shadow">Veja nossos produtos em ação</h3>
                  <p className="text-center max-w-2xl px-4">
                    Descubra como as formas de silicone Utilar podem transformar sua experiência na cozinha com praticidade e qualidade.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Resumo do Pedido */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Resumo do Pedido</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Produto Principal:</span>
                <span className="font-bold text-gray-800">R$ {subtotal.toFixed(2)}</span>
              </div>
              {selectedRecommended.length > 0 && (
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Produtos Adicionais (20% OFF):</span>
                  <span className="font-bold text-green-600">R$ {recommendedSubtotal.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Frete:</span>
                <span className="font-bold text-gray-800">R$ {shippingCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-2xl border-t pt-3">
                <span className="font-bold text-gray-800">Total:</span>
                <span className="font-bold text-blue-900">R$ {total.toFixed(2)}</span>
              </div>
              {selectedRecommended.length > 0 && (
                <div className="text-center text-sm text-green-600 font-medium">
                  Você economizou R$ {(selectedRecommended.reduce((sum, p) => sum + (p.price * 0.2), 0)).toFixed(2)} com os descontos!
                </div>
              )}
            </div>
          </div>

          {/* Informações de Segurança */}
          <div className="flex items-center justify-center text-gray-600 text-sm">
            <Shield className="mr-2 text-green-600" size={16} />
            <span>Pagamento 100% seguro via Mercado Pago | Seus dados estão protegidos | Site verificado e seguro</span>
          </div>
        </div>
      </div>
    </div>
  );
}