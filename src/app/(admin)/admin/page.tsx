// src/app/(admin)/admin/page.tsx
import { Product } from '@/types';
import Link from 'next/link';
import Image from 'next/image';
import styles from './AdminPage.module.css';

async function getProducts() {
  const res = await fetch(`${process.env.API_URL}/api/products`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch products');
  const data = await res.json();
  return data.data;
}

export default async function AdminPage() {
  const products: Product[] = await getProducts();

  return (
    <div>
      <div className={styles.title}>
        <h2>Manage Products</h2>
        <Link href="/admin/products/new" className={styles.createButton}>
          + Create New
        </Link>
      </div>
      
      <div className={styles.productList}>
        {products.map((product) => (
          <div key={product._id} className={styles.productItem}>
            <Image 
              src={product.imageUrl} 
              alt={product.name}
              width={50}
              height={50}
              className={styles.productImage}
            />
            <div className={styles.productInfo}>
              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>
            </div>
            <div className={styles.productActions}>
              <Link href={`/admin/products/${product._id}`}>
                Edit
              </Link>
              {/* Delete button will be added later */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}