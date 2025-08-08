import React from 'react';
import ProductCard from './ProductCard';
import MobileRecipeCarousel from './MobileRecipeCarousel';
import { Product } from '../types/Product';

interface ProductGridProps {
  products: Product[];
  onBuyClick: (product: Product) => void;
}

export default function ProductGrid({ products, onBuyClick }: ProductGridProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <React.Fragment key={product.id}>
            <ProductCard
              product={product}
              onBuyClick={onBuyClick}
            />
            {/* Insert recipe carousel after every 2 products on mobile */}
            {(index + 1) % 2 === 0 && index < products.length - 1 && (
              <div className="md:hidden col-span-full">
                <MobileRecipeCarousel />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}