// src/components/ProductCard.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types'; // Use the shared type
import { useCartStore } from '@/store/cartStore';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className={styles.card}>
      {/* Use product._id for the link */}
      <Link href={`/products/${product._id}`}>
        <div className={styles.imageContainer}>
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={500}
            height={500}
            className={styles.image}
            priority // Helps load images faster
          />
        </div>
      </Link>
      <div className={styles.details}>
        <h3 className={styles.name}>
          <Link href={`/products/${product._id}`}>{product.name}</Link>
        </h3>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <button
          onClick={() => addToCart(product)}
          className={styles.button}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;