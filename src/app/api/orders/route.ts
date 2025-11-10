// src/app/api/orders/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/dbConnect';
import Order from '@/models/Orders';
import Product from '@/models/Product'; // We need this model for population

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 });
  }

  await dbConnect();

  try {
    // --- THIS IS THE FIX ---
    // .populate() will find the product for each item
    // and replace the ID with the full product document.
    const orders = await Order.find({ userEmail: session.user.email })
                              .sort({ createdAt: -1 })
                              .populate('items.product'); // <-- HERE
                              
    return NextResponse.json({ success: true, data: orders });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}