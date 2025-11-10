// src/app/(pages)/dashboard/page.tsx
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { IOrder } from '@/models/Orders';
import styles from './DashboardPage.module.css';
import Image from 'next/image';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.replace('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders');
        const data = await res.json();
        if (data.success) {
          setOrders(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [session, status, router]);

  if (status === 'loading' || loading) {
    return <div className={styles.loading}>Loading...</div>;
  }
  if (!session) return null;

  return (
    <div>
      <h1 className={styles.title}>Hi, {session.user?.name}</h1>
      <h2>Your Order History</h2>

      <div className={styles.orderList}>
        {orders.length === 0 ? (
          <p>You have not placed any orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order._id as string} className={styles.orderCard}>
              <div className={styles.orderHeader}>
                <div>
                  <h3>Order Total: ${order.total.toFixed(2)}</h3>
                  <p>Order ID: <span className={styles.orderId}>{order._id}</span></p>
                </div>
                <p>Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className={styles.orderBody}>
                <p>Status: <span className={styles.orderStatus}>{order.status}</span></p>
                
                {/* --- THIS IS THE NEW PART --- */}
                {/* Render the list of items in the order */}
                <ul className={styles.itemList}>
                  {order.items.map((item) => (
                    <li key={item.product._id}>
                      <div className={styles.item}>
                        <Image
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          width={60}
                          height={60}
                          className={styles.itemImage}
                        />
                        <div className={styles.itemDetails}>
                          <h4>{item.product.name}</h4>
                          <p>Quantity: {item.quantity}</p>
                          {/* --- THIS LINE IS NOW FIXED --- */}
                          <p>Price: ${item.product.price.toFixed(2)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                {/* --------------------------- */}

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}