// src/app/api/checkout_sessions/route.ts
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { CartItem } from '@/store/cartStore';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  try {
    const { cart } = await request.json();

    const lineItems = cart.map((item: CartItem) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    // --- THIS IS THE FIX ---
    // We create a simple version of the cart to store in the metadata
    const cartMetadata = cart.map((item: CartItem) => ({
      product: item._id, // Send the Product ID
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.API_URL}/success`,
      cancel_url: `${process.env.API_URL}/cart`,
      // --- HERE ---
      // We attach the cart data (as a string) to the session
      metadata: {
        cart: JSON.stringify(cartMetadata),
      },
    });

    return NextResponse.json({ success: true, url: session.url });
  } catch (error) {
    console.error("Stripe Error:", error);
    return NextResponse.json({ success: false, error: 'Error creating checkout session' }, { status: 500 });
  }
}