'use client';

import { products } from '@/lib/mock-data';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === parseInt(params.id, 10));
  const addToCart = useCartStore((state) => state.addToCart);

  if (!product) {
    return <div className="text-center py-20">Product not found.</div>;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="rounded-lg overflow-hidden border border-gray-700">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={800}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-white">{product.name}</h1>
          <p className="mt-4 text-3xl text-cyan-400">${product.price.toFixed(2)}</p>
          <div className="mt-6">
            <h3 className="sr-only">Description</h3>
            <div className="text-base text-gray-300 space-y-6">
              <p>{product.description}</p>
            </div>
          </div>
          <div className="mt-10">
            <button
              onClick={() => addToCart(product)}
              className="w-full max-w-xs bg-cyan-600 text-white py-3 px-8 rounded-md hover:bg-cyan-500 transition-colors duration-300 text-base font-medium"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}