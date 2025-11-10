'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Minus, Trash2 } from 'lucide-react';
import styles from './CartPage.module.css';
import { useSession } from 'next-auth/react'; // 1. Import useSession
import { useRouter } from 'next/navigation'; // 2. Import useRouter

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCartStore();
  const [loading, setLoading] = useState(false);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const { data: session } = useSession(); // 3. Get the user's session
  const router = useRouter();             // 4. Get the router

  const handleCheckout = async () => {
    // --- 5. THIS IS THE SECURITY CHECK ---
    // If there is no user session, redirect to login
    if (!session) {
      router.push('/login?redirect=/cart'); // Send them to login
      return;
    }
    // ------------------------------------

    setLoading(true);
    try {
      const res = await fetch('/api/checkout_sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart }),
      });

      const data = await res.json();
      if (data.success && data.url) {
        window.location.href = data.url;
      } else {
        console.error('Checkout failed:', data.error);
        setLoading(false);
      }
    } catch (error) {
      console.error('Checkout failed:', error);
      setLoading(false);
    }
  };

  // ... (keep the rest of your file, including the empty cart UI and JSX)
  if (cart.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h1>Your Cart is Empty</h1>
        <Link href="/products" className={styles.shoppingButton}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className={styles.title}>Your Shopping Cart</h1>
      <div className={styles.layoutGrid}>
        <div className={styles.cartItems}>
          <ul className={styles.list}>
            {cart.map((product) => (
              <li key={product._id} className={styles.listItem}>
                <div className={styles.imageContainer}>
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={100}
                    height={100}
                    className={styles.image}
                  />
                </div>
                <div className={styles.itemDetails}>
                  <div className={styles.itemHeader}>
                    <h3><Link href={`/products/${product._id}`}>{product.name}</Link></h3>
                    <p>${(product.price * product.quantity).toFixed(2)}</p>
                  </div>
                  <div className={styles.itemActions}>
                    <div className={styles.quantityControl}>
                      <button onClick={() => updateQuantity(product._id, 'decrease')}><Minus size={16} /></button>
                      <p>{product.quantity}</p>
                      <button onClick={() => updateQuantity(product._id, 'increase')}><Plus size={16} /></button>
                    </div>
                    <button onClick={() => removeFromCart(product._id)} type="button" className={styles.removeButton}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Order Summary */}
        <div>
          <div className={styles.summaryBox}>
            <h2>Order summary</h2>
            <div className={styles.summaryLine}>
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <div className={`${styles.summaryLine} ${styles.summaryTotal}`}>
              <p style={{ fontWeight: 500 }}>Order total</p>
              <p style={{ fontWeight: 500 }}>${subtotal.toFixed(2)}</p>
            </div>
            <button 
              className={styles.checkoutButton} 
              onClick={handleCheckout} 
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Checkout'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}