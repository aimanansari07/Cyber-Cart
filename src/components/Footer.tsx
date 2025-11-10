// src/components/Footer.tsx
import { Github, Twitter, Linkedin } from 'lucide-react';
import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Column 1: About */}
          <div className={styles.column}>
            <h3>CyberCart</h3>
            <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
              The future of online shopping, delivering innovative products for a modern world.
            </p>
          </div>

          {/* Column 2: Shop */}
          <div className={styles.column}>
            <h3>Shop</h3>
            <ul className={styles.links}>
              <li><Link href="/products">All Products</Link></li>
              <li><Link href="#">Apparel</Link></li>
              <li><Link href="#">Electronics</Link></li>
              <li><Link href="#">Accessories</Link></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className={styles.column}>
            <h3>Support</h3>
            <ul className={styles.links}>
              <li><Link href="#">FAQ</Link></li>
              <li><Link href="#">Shipping</Link></li>
              <li><Link href="#">Returns</Link></li>
              <li><Link href="#">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>&copy; {new Date().getFullYear()} CyberCart. All Rights Reserved.</p>
          <div className={styles.socials}>
            <a href="#" aria-label="Github"><Github size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" aria-label="Linkedin"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;