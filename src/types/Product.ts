export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  colors: string[];
  description: string;
  videoUrl?: string;
  dimensions?: string;
  temperature?: string;
  colorImages?: {
    [color: string]: {
      primary: string;
      secondary: string;
    };
  };
}

export interface ShippingOption {
  name: string;
  delivery_time: number;
  price: number;
  error?: string;
}

export interface PaymentData {
  transaction_amount: number;
  description: string;
  payment_method_id: string;
  payer: {
    email: string;
    first_name: string;
    identification: {
      type: string;
      number: string;
    };
  };
}

export interface CheckoutFormData {
  fullname: string;
  email: string;
  cpf: string;
  address: string;
  cep: string;
}
export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  author: string;
  category: 'doces' | 'salgados';
  subcategory: 'bolos' | 'paes' | 'tortas' | 'salgadinhos' | 'sobremesas' | 'massas' | 'pratos principais' | 'lanches';
  ingredients: string[];
  instructions: string;
  prepTime: string;
  cookTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}