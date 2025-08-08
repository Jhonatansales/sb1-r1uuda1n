import React, { useState, useEffect } from 'react';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { Product, CheckoutFormData } from '../types/Product';

interface MercadoPagoCheckoutProps {
  product: Product;
  formData: CheckoutFormData;
  total: number;
  onBack: () => void;
  onOrderComplete: (title: string, message: string) => void;
}

declare global {
  interface Window {
    MercadoPago: any;
  }
}

export default function MercadoPagoCheckout({ 
  product, 
  formData, 
  total, 
  onBack, 
  onOrderComplete 
}: MercadoPagoCheckoutProps) {
  const [mp, setMp] = useState<any>(null);
  const [cardForm, setCardForm] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://sdk.mercadopago.com/js/v2';
    script.onload = () => {
      const mercadoPago = new window.MercadoPago('TEST-fc2382bf-30e5-40e6-b2a5-872f97cec234');
      setMp(mercadoPago);
      
      const form = mercadoPago.cardForm({
        amount: total.toString(),
        iframe: true,
        form: {
          id: "form-checkout",
          cardNumber: {
            id: "form-checkout__cardNumber",
            placeholder: "Número do cartão",
          },
          expirationDate: {
            id: "form-checkout__expirationDate",
            placeholder: "MM/YY",
          },
          securityCode: {
            id: "form-checkout__securityCode",
            placeholder: "Código de segurança",
          },
          cardholderName: {
            id: "form-checkout__cardholderName",
            placeholder: "Titular do cartão",
          },
          issuer: {
            id: "form-checkout__issuer",
            placeholder: "Banco emissor",
          },
          installments: {
            id: "form-checkout__installments",
            placeholder: "Parcelas",
          },
          identificationType: {
            id: "form-checkout__identificationType",
            placeholder: "Tipo de documento",
          },
          identificationNumber: {
            id: "form-checkout__identificationNumber",
            placeholder: "Número do documento",
          },
          cardholderEmail: {
            id: "form-checkout__cardholderEmail",
            placeholder: "E-mail",
          },
        },
        callbacks: {
          onFormMounted: (error: any) => {
            if (error) console.warn("Form Mounted handling error: ", error);
          },
          onSubmit: async (event: any) => {
            event.preventDefault();
            setIsLoading(true);
            
            try {
              const { token, ...formData } = form.getCardFormData();
              
              const paymentData = {
                token,
                transaction_amount: total,
                description: `Compra de ${product.name} - Utilar`,
                installments: Number(formData.installments),
                payment_method_id: formData.payment_method_id,
                issuer_id: formData.issuer_id,
                payer: {
                  email: formData.cardholderEmail,
                  identification: {
                    type: formData.identificationType,
                    number: formData.identificationNumber,
                  },
                },
              };

              // Simulate payment processing for demo
              await new Promise(resolve => setTimeout(resolve, 3000));
              
              // Simulate successful payment
              setPaymentSuccess(true);
              onOrderComplete('Pagamento Aprovado! (DEMO)', 'Este é um pagamento de demonstração. Em produção, seria processado pelo Mercado Pago.');

            } catch (error: any) {
              console.error('Erro no pagamento:', error);
              onOrderComplete('Erro no Pagamento (DEMO)', 'Erro na simulação do pagamento. Em produção, seria processado pelo Mercado Pago.');
            } finally {
              setIsLoading(false);
            }
          },
          onFetching: (resource: any) => {
            console.log("Fetching resource: ", resource);
          }
        },
      });
      
      setCardForm(form);
    };
    
    document.head.appendChild(script);
    
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [total, product.name, onOrderComplete]);

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Pagamento Aprovado!</h2>
          <p className="text-gray-600 mb-6">Seu pedido foi processado com sucesso.</p>
          <button 
            onClick={onBack}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Voltar à Loja
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200"
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Pagamento Seguro</h1>
            <div className="flex items-center justify-center mb-4">
              <CreditCard className="mr-2 text-blue-600" size={24} />
              <span className="text-lg text-gray-600">Mercado Pago</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">Total: R$ {total.toFixed(2)}</p>
          </div>

          <form id="form-checkout">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">E-mail</label>
                <input
                  id="form-checkout__cardholderEmail"
                  name="cardholderEmail"
                  type="email"
                  defaultValue={formData.email}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Número do Cartão</label>
                <input
                  id="form-checkout__cardNumber"
                  name="cardNumber"
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Vencimento</label>
                  <input
                    id="form-checkout__expirationDate"
                    name="expirationDate"
                    type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">CVV</label>
                  <input
                    id="form-checkout__securityCode"
                    name="securityCode"
                    type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Nome no Cartão</label>
                <input
                  id="form-checkout__cardholderName"
                  name="cardholderName"
                  type="text"
                  defaultValue={formData.fullname}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Tipo de Documento</label>
                  <select
                    id="form-checkout__identificationType"
                    name="identificationType"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Selecione</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Número do Documento</label>
                  <input
                    id="form-checkout__identificationNumber"
                    name="identificationNumber"
                    type="text"
                    defaultValue={formData.cpf}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Banco Emissor</label>
                <select
                  id="form-checkout__issuer"
                  name="issuer"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Selecione</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Parcelas</label>
                <select
                  id="form-checkout__installments"
                  name="installments"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Selecione</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Processando...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2" size={20} />
                    Pagar R$ {total.toFixed(2)}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}