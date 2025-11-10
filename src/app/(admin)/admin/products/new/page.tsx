// src/app/(admin)/admin/products/new/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './NewProduct.module.css';

export default function NewProductPage() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState<File | null>(null); // State for the file
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  const categories = ["Apparel", "Footwear", "Accessories", "Electronics", "Gadgets", "Home Goods"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!name || !price || !description || !category || !image) {
      setError('Please fill out all fields and upload an image.');
      setLoading(false);
      return;
    }

    // 1. Create FormData
    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('image', image);

    try {
      // 2. Send FormData (not JSON)
      const res = await fetch('/api/products', {
        method: 'POST',
        body: formData, // Send formData
      });

      if (res.ok) {
        router.push('/admin');
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to create product.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h1 className={styles.title}>Create New Product</h1>
      
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="name">Product Name</label>
        <input
          id="name"
          className={styles.input}
          type="text"
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="price">Price (USD)</label>
        <input
          id="price"
          className={styles.input}
          type="number"
          step="0.01"
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      {/* --- UPDATED IMAGE INPUT --- */}
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="image">Image</label>
        <input
          id="image"
          className={styles.input}
          type="file"
          accept="image/*" // Accepts all image formats
          onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
        />
      </div>
      
      {/* --- UPDATED CATEGORY SELECT --- */}
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="category">Category</label>
        <select
          id="category"
          className={styles.input}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="" disabled>Select a category</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="description">Description</label>
        <textarea
          id="description"
          className={styles.textarea}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button className={styles.button} type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Product'}
      </button>
      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}