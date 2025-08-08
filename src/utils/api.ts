import { ShippingOption, PaymentData } from '../types/Product';

export async function calculateShipping(cep: string, productPrice: number): Promise<ShippingOption[]> {
  // Simulating API call with mock data for demo
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const mockData: ShippingOption[] = [
    { name: 'Correios PAC', delivery_time: 7, price: 25.50 },
    { name: 'Correios SEDEX', delivery_time: 3, price: 45.80 },
    { name: 'Jadlog .Package', delivery_time: 5, price: 32.10 }
  ];
  
  return mockData;
}

export async function processPayment(paymentData: PaymentData): Promise<boolean> {
  // Simulating payment processing for demo
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  console.log("Payment processed (simulation):", paymentData);
  return true;
}

export async function sendOrderNotification(orderDetails: any): Promise<void> {
  // Simulating email notification for demo
  await new Promise(resolve => setTimeout(resolve, 500));
  
  console.log("Order notification sent (simulation):", orderDetails);
}