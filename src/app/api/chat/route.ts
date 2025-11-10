// src/app/api/chat/route.ts
import { streamText, type CoreMessage } from 'ai';
import { google } from '@ai-sdk/google';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/dbConnect';
import Order from '@/models/Orders';
import Product from '@/models/Product';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const session = await getServerSession(authOptions);
    
    // --- 1. RAG - RETRIEVAL ---
    let context = '';
    const lastUserMessage = messages[messages.length - 1].content.toLowerCase();
    await dbConnect();

    // Check for order-related queries
    if (lastUserMessage.includes('order') || lastUserMessage.includes('track') || lastUserMessage.includes('shipping') || lastUserMessage.includes('delivery')) {
      if (session?.user?.email) {
        const orders = await Order.find({ userEmail: session.user.email })
          .sort({ createdAt: -1 })
          .limit(5);
        
        if (orders.length > 0) {
          context += "\n=== USER'S ORDER HISTORY ===\n";
          orders.forEach(order => {
            context += `Order #${order._id}\n`;
            context += `  Status: ${order.status}\n`;
            context += `  Total: $${order.total.toFixed(2)}\n`;
            context += `  Date: ${order.createdAt.toLocaleDateString()}\n`;
            context += `  Items: ${order.items?.length || 0} item(s)\n\n`;
          });
        } else {
          context += "\n=== USER'S ORDER HISTORY ===\nNo orders found for this user.\n\n";
        }
      } else {
        context += "\n=== ORDER INFO ===\nUser is not logged in. They need to log in to view their orders.\n\n";
      }
    }

    // Check for product-related queries
    if (lastUserMessage.includes('product') || lastUserMessage.includes('buy') || 
        lastUserMessage.includes('sell') || lastUserMessage.includes('price') ||
        lastUserMessage.includes('hoodie') || lastUserMessage.includes('shoe') ||
        lastUserMessage.includes('watch') || lastUserMessage.includes('item')) {
      
      // Try to find specific products mentioned
      let productQuery = {};
      if (lastUserMessage.includes('hoodie')) {
        productQuery = { name: { $regex: /hoodie/i } };
      } else if (lastUserMessage.includes('shoe')) {
        productQuery = { name: { $regex: /shoe/i } };
      } else if (lastUserMessage.includes('watch')) {
        productQuery = { name: { $regex: /watch/i } };
      } else {
        // Get some featured products
        productQuery = {};
      }
      
      const products = await Product.find(productQuery).limit(5);
      if (products.length > 0) {
        context += "\n=== AVAILABLE PRODUCTS ===\n";
        products.forEach(product => {
          context += `${product.name}\n`;
          context += `  Price: $${product.price.toFixed(2)}\n`;
          context += `  Description: ${product.description || 'No description available'}\n\n`;
        });
      }
    }

    // --- 2. RAG - AUGMENTATION (Better System Prompt) ---
    const systemPrompt = `You are a friendly and helpful AI assistant for CyberCart, an e-commerce store.

Your role is to:
- Answer customer questions about products, orders, shipping, returns, and policies
- Provide helpful shopping assistance and recommendations
- Be conversational and personable
- Guide users through the shopping experience

IMPORTANT GUIDELINES:
1. For general questions (greetings, how can you help, what you do): Respond naturally based on your role as a CyberCart assistant
2. For product questions: Use the product information provided in the context below
3. For order questions: Use the order information from the context, or ask users to log in if not authenticated
4. For policy questions (payment, shipping, returns): Provide general helpful information about common e-commerce practices, and mention you can look up specific CyberCart policies if needed
5. Always be friendly, concise, and helpful

STORE INFORMATION:
- Store Name: CyberCart
- We sell various products including hoodies, shoes, watches, and other tech accessories
- Standard shipping takes 5-7 business days
- We accept major credit cards and PayPal
- 30-day return policy on most items

${context ? `\n=== RELEVANT CONTEXT FROM DATABASE ===\n${context}\n================================\n` : ''}

Remember: You're here to help customers have a great shopping experience!`;

    // --- 3. RAG - GENERATION ---
    const result = await streamText({
      model: google('gemini-2.5-flash'),
      system: systemPrompt,
      messages: messages as CoreMessage[],
      temperature: 0.7,
      maxTokens: 500,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}