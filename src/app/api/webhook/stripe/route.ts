// src/app/api/webhook/stripe/route.ts
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import dbConnect from '@/lib/dbConnect';
import Order from '@/models/Orders';
import User from '@/models/User';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const sig = request.headers.get('stripe-signature') as string;

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
    } catch (err: any) {
      return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;

      if (!session.customer_details?.email) {
        throw new Error("Customer email not found");
      }
      if (!session.metadata?.cart) {
        throw new Error("Cart metadata not found");
      }
      if (!session.payment_intent) {
        throw new Error("Payment intent not found");
      }

      await dbConnect();

      // --- THIS IS THE FIX ---
      // 1. Parse the cart data we stored in the metadata
      const cartItems = JSON.parse(session.metadata.cart);
      const orderTotal = (session.amount_total || 0) / 100;

      // 2. Create the new Order in your database
      await Order.create({
        userEmail: session.customer_details.email,
        items: cartItems, // <-- Use the cart data from metadata
        total: orderTotal,
        stripePaymentId: session.payment_intent as string,
        status: 'Pending',
      });

      console.log(`✅ Order created for ${session.customer_details.email}`);
    }

    return new NextResponse(null, { status: 200 });
  } catch (error) {
    console.error("Webhook Error:", error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}