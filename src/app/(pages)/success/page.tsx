import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div style={{ textAlign: 'center', padding: '5rem' }}>
      <h1>Payment Successful!</h1>
      <p>Thank you for your order.</p>
      <Link href="/" style={{ color: '#22d3ee', textDecoration: 'underline' }}>
        Continue Shopping
      </Link>
    </div>
  );
}