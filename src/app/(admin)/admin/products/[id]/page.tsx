// src/app/(admin)/admin/products/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import styles from '../new/NewProduct.module.css'; // We can reuse the same CSS!
import { Product } from '@/types';

export default function EditProductPage() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const params = useParams(); // Gets the [id] from the URL
  const { id } = params;

  const categories = ["Apparel", "Footwear", "Accessories", "Electronics", "Gadgets", "Home Goods"];

  // 1. Fetch the product data on page load
  useEffect(() => {
    if (!id) return;
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/admin/products/${id}`);
        const data = await res.json();
        if (data.success) {
          const product: Product = data.data;
          setName(product.name);
          setPrice(product.price.toString());
          setDescription(product.description);
          setCategory(product.category);
          setCurrentImageUrl(product.imageUrl);
        } else {
          setError('Failed to fetch product data.');
        }
      } catch (err) {
        setError('An error occurred.');
      }
    };
    fetchProduct();
  }, [id]);

  // 2. Handle the UPDATE (PUT) submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('description', description);
    formData.append('category', category);
    if (image) { // Only append image if a new one was selected
      formData.append('image', image);
    }

    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'PUT',
        body: formData,
      });

      if (res.ok) {
        router.push('/admin'); // Go back to admin list on success
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to update product.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // 3. Handle the DELETE submit
  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this product? This cannot be undone.')) {
      return;
    }
    
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        router.push('/admin'); // Go back to admin list on success
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to delete product.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h1 className={styles.title}>Edit Product</h1>
      
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="name">Product Name</label>
        <input id="name" className={styles.input} type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="price">Price (USD)</label>
        <input id="price" className={styles.input} type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="image">Image</label>
        <img src={currentImageUrl} alt="Current product" width={100} style={{ marginBottom: '10px', borderRadius: '4px' }} />
        <input id="image" className={styles.input} type="file" accept="image/*" onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)} />
        <small>Upload a new image to replace the current one.</small>
      </div>
      
      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="category">Category</label>
        <select id="category" className={styles.input} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="" disabled>Select a category</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label} htmlFor="description">Description</label>
        <textarea id="description" className={styles.textarea} value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <button className={styles.button} type="submit" disabled={loading}>
        {loading ? 'Updating...' : 'Update Product'}
      </button>

      {/* DELETE BUTTON */}
      <button 
        type="button" 
        onClick={handleDelete}
        className={styles.button}
        style={{ backgroundColor: '#dc2626', marginTop: '1rem' }}
      >
        Delete Product
      </button>
      
      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}