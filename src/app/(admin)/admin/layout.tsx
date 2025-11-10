// src/app/(admin)/admin/layout.tsx
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { IOrder } from '@/models/Orders'; // We need this type

// We need to update our session type to include the 'role'
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: 'user' | 'admin'; // <-- Add role to session type
    };
  }
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return; // Wait until session is loaded

    // If not logged in, or if logged in but NOT an admin, redirect
    if (!session || session.user?.role !== 'admin') {
      router.replace('/'); // Redirect to homepage
    }
  }, [session, status, router]);

  // While loading or if not an admin, show a simple loading message
  if (status === 'loading' || !session || session.user?.role !== 'admin') {
    return <div style={{padding: '5rem', textAlign: 'center'}}>Loading...</div>;
  }

  // If we are here, user is an admin. Show the admin content.
  return <div>{children}</div>;
}