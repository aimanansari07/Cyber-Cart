// src/app/(pages)/products/page.tsx
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types'; // Import our new type

// This function fetches data directly from our API endpoint
async function getProducts() {
  // We use process.env.API_URL for flexibility between development and production
  const res = await fetch(`${process.env.API_URL}/api/products`, {
    cache: 'no-store', // Ensures we always get the latest data
  });

  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  const data = await res.json();
  return data.data; // The products are in the 'data' property
}

// The page is now an 'async' component
export default async function ProductsPage() {
  const products: Product[] = await getProducts();

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    gap: '1.5rem',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 'bold', marginBottom: '2.5rem' }}>
        All Products
      </h1>
      <div style={gridStyles}>
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}