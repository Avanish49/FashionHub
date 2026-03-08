import { Calendar, Tag } from 'lucide-react';
import { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
  onPreBook: (product: Product) => void;
}

export function ProductCard({ product, onPreBook }: ProductCardProps) {
  const availableDate = new Date(product.available_date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
          <span className="text-sm font-semibold text-gray-800">${product.price}</span>
        </div>
      </div>

      <div className="p-5">
        <div className="mb-2">
          <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
          {product.name}
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>Available: {availableDate}</span>
        </div>

        <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
          <Tag className="w-4 h-4" />
          <span>{product.stock_quantity} items available</span>
        </div>

        <button
          onClick={() => onPreBook(product)}
          className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200"
        >
          Pre-Book Now
        </button>
      </div>
    </div>
  );
}
