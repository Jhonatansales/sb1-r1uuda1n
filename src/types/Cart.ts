export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedColor: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

import { Product } from './Product';