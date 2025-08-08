import React, { useState } from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Clock, Shield, Truck, HelpCircle, FileText } from 'lucide-react';

interface SupportPagesProps {
  currentPage: string;
  onBack: () => void;
}

export default function SupportPages({ currentPage, onBack }: SupportPagesProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'faq':
        return (
          <div>
            <div className="flex items-center mb-8">
              <HelpCircle className="mr-3 text-red-600" size={32} />
              <h1 className="text-4xl font-bold text-gray-800">Perguntas Frequentes</h1>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Qual a temperatura máxima que as formas suportam?</h3>
                <p className="text-gray-600">As formas de silicone Utilar são resistentes a temperaturas de -40°C até 230°C, sendo ideais para uso em fornos, airfryers, micro-ondas e congeladores.</p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">É preciso untar as formas antes de usar?</h3>
                <p className="text-gray-600">Não é necessário untar as formas de silicone Utilar, pois elas possuem superfície antiaderente. No entanto, para receitas muito açucaradas ou pegajosas, uma leve camada de óleo pode facilitar ainda mais o desenformar.</p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Como limpar corretamente as formas de silicone?</h3>
                <p className="text-gray-600">Lave com água morna e detergente neutro. Evite usar esponjas abrasivas que podem danificar a superfície. As formas Utilar são compatíveis com máquinas de lavar louça, mas recomendamos a lavagem manual para maior durabilidade.</p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">As formas de silicone são seguras para alimentos?</h3>
                <p className="text-gray-600">Sim, todas as formas Utilar são fabricadas com silicone de grau alimentício, livre de BPA e outros componentes tóxicos, sendo totalmente seguras para o preparo de alimentos.</p>
              </div>
            </div>
          </div>
        );

      case 'shipping':
        return (
          <div>
            <div className="flex items-center mb-8">
              <Truck className="mr-3 text-red-600" size={32} />
              <h1 className="text-4xl font-bold text-gray-800">Política de Envio</h1>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Prazo de Processamento</h3>
                  <p className="text-gray-600">Todos os pedidos são processados em até 2 dias úteis após a confirmação do pagamento.</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Opções de Entrega</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• <strong>Correios PAC:</strong> 7-12 dias úteis</li>
                    <li>• <strong>Correios SEDEX:</strong> 3-5 dias úteis</li>
                    <li>• <strong>Jadlog .Package:</strong> 5-8 dias úteis</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Frete Grátis</h3>
                  <p className="text-gray-600">Oferecemos frete grátis para compras acima de R$ 150,00 em todo o Brasil.</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Rastreamento</h3>
                  <p className="text-gray-600">Após o envio, você receberá um código de rastreamento por e-mail para acompanhar sua encomenda.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'returns':
        return (
          <div>
            <div className="flex items-center mb-8">
              <FileText className="mr-3 text-red-600" size={32} />
              <h1 className="text-4xl font-bold text-gray-800">Política de Devolução</h1>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Prazo para Devolução</h3>
                  <p className="text-gray-600">Você tem até 30 dias após o recebimento do produto para solicitar a devolução.</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Condições para Devolução</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Produto em perfeito estado, sem uso</li>
                    <li>• Embalagem original preservada</li>
                    <li>• Nota fiscal ou comprovante de compra</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Como Solicitar</h3>
                  <p className="text-gray-600">Entre em contato conosco através do e-mail ou WhatsApp informando o número do pedido e o motivo da devolução.</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Reembolso</h3>
                  <p className="text-gray-600">O reembolso será processado em até 7 dias úteis após recebermos o produto devolvido.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'warranty':
        return (
          <div>
            <div className="flex items-center mb-8">
              <Shield className="mr-3 text-red-600" size={32} />
              <h1 className="text-4xl font-bold text-gray-800">Garantia</h1>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Garantia de Qualidade</h3>
                  <p className="text-gray-600">Todos os produtos Utilar possuem garantia de 12 meses contra defeitos de fabricação.</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">O que está coberto</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Defeitos de fabricação</li>
                    <li>• Problemas na estrutura do silicone</li>
                    <li>• Falhas no material antiaderente</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">O que não está coberto</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Danos causados por uso inadequado</li>
                    <li>• Desgaste natural do produto</li>
                    <li>• Danos causados por temperaturas extremas</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Como acionar a garantia</h3>
                  <p className="text-gray-600">Entre em contato conosco com fotos do produto e comprovante de compra. Avaliaremos o caso e providenciaremos a troca se necessário.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div>
            <div className="flex items-center mb-8">
              <Mail className="mr-3 text-red-600" size={32} />
              <h1 className="text-4xl font-bold text-gray-800">Contacte-nos</h1>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Informações de Contato</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="mr-3 text-red-600" size={20} />
                    <span className="text-gray-600">contato@utilar.com.br</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Phone className="mr-3 text-red-600" size={20} />
                    <span className="text-gray-600">(11) 99999-9999</span>
                  </div>
                  
                  <div className="flex items-center">
                    <MapPin className="mr-3 text-red-600" size={20} />
                    <span className="text-gray-600">São Paulo, SP - Brasil</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Clock className="mr-3 text-red-600" size={20} />
                    <span className="text-gray-600">Segunda a Sexta: 9h às 18h</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Envie uma Mensagem</h3>
                
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Seu Nome"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                  
                  <input
                    type="email"
                    placeholder="Seu E-mail"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                  
                  <input
                    type="text"
                    placeholder="Assunto"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  />
                  
                  <textarea
                    placeholder="Sua Mensagem"
                    rows={5}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  ></textarea>
                  
                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
                  >
                    Enviar Mensagem
                  </button>
                </form>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Página não encontrada</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center text-red-600 hover:text-red-800 transition-colors duration-200"
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar para a loja
        </button>
        
        {renderPage()}
      </div>
    </div>
  );
}