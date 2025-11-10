// src/app/(pages)/page.tsx
import ProductCard from '@/components/ProductCard';
import styles from './HomePage.module.css';
import { Product } from '@/types';
import Link from 'next/link';

async function getProducts() {
  const res = await fetch(`${process.env.API_URL}/api/products`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  const data = await res.json();
  return data.data;
}

export default async function HomePage() {
  const allProducts: Product[] = await getProducts();
  const featuredProducts = allProducts.slice(0, 8); // Show first 8 products

  return (
    <div>
      <section className={styles.hero}>
        <h1>Welcome to <span>CyberCart</span></h1>
        <p>Discover the future of online shopping. Innovative products for a modern world.</p>
        <Link href="/products" className={styles.heroButton}>
          Shop Now
        </Link>
      </section>

      <section className={styles.featuredProducts}>
        <h2>Featured Products</h2>
        <div className={styles.grid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}