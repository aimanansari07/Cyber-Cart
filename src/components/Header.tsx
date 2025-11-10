'use client';

import Link from 'next/link';
import { ShoppingBag, User, LogOut } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import styles from './Header.module.css';
import { useSession, signOut } from 'next-auth/react';

const Header = () => {
  const cart = useCartStore((state) => state.cart);
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const { data: session } = useSession(); 

  return (
    <header className={styles.header}>
      <div className={`${styles.nav} container`}>
        <Link href="/" className={styles.logo}>CyberCart</Link>
        <nav className={styles.navLinks}>
          <Link href="/">Home</Link>
          <Link href="/products">  All Products </Link>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link href="/cart" className={styles.cartIcon}>
            <ShoppingBag size={24} />
            {itemCount > 0 && <span className={styles.itemCount}>{itemCount}</span>}
          </Link>
          {session ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>Hi, {session.user?.name}</span>
              
              {/* --- THIS IS THE DASHBOARD LINK --- */}
              <Link href="/dashboard" className={styles.loginIcon} title="Dashboard">
                <User size={22} />
              </Link>

              <button onClick={() => signOut()} title="Logout" style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0 }}>
                <LogOut size={22} />
              </button>
            </div>
          ) : (
            <Link href="/login" className={styles.loginIcon} title="Login">
              <User size={24} />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;