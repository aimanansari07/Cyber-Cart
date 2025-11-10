// src/app/api/products/route.ts
export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

// --- THIS IS THE 'GET' FUNCTION THAT WAS MISSING ---
export async function GET() {
  await dbConnect();
  try {
    // We now sort by _id in descending order (-1) to get newest products first
    const products = await Product.find({}).sort({ _id: -1 }); 
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}

// --- THIS IS YOUR NEW 'POST' FUNCTION ---
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  // @ts-ignore
  if (!session || session.user?.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Not Authorized' }, { status: 401 });
  }

  try {
    await dbConnect();

    // 1. Read FormData instead of JSON
    const formData = await request.formData();
    const file = formData.get('image') as File | null;
    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const description = formData.get('description') as string;
    const category = formData.get('category') as string;

    if (!file) {
      return NextResponse.json({ success: false, error: 'Image is required.' }, { status: 400 });
    }

    // 2. Upload image to Cloudinary
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadResult: any = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: 'cybercart_products' },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );
      uploadStream.end(buffer);
    });

    // 3. Get the secure URL from Cloudinary
    const imageUrl = uploadResult.secure_url;

    // 4. Create the product in MongoDB
    const newProduct = await Product.create({
      name,
      price,
      description,
      imageUrl, // Use the new Cloudinary URL
      category,
    });

    return NextResponse.json({ success: true, data: newProduct }, { status: 201 });
  } catch (error: any) {
    console.error('Failed to create product:', error);
    return NextResponse.json({ success: false, error: error.message || 'Server Error' }, { status: 500 });
  }
}