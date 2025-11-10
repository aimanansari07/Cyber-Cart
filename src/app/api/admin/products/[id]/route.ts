// src/app/api/admin/products/[id]/route.ts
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

// Helper function to check for admin
async function isAdmin() {
  const session = await getServerSession(authOptions);
  // @ts-ignore
  return session?.user?.role === 'admin';
}

// --- 1. GET A SINGLE PRODUCT (for pre-filling the form) ---
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ success: false, error: 'Not Authorized' }, { status: 401 });
  }
  
  try {
    await dbConnect();
    const product = await Product.findById(params.id);
    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: product });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// --- 2. UPDATE A PRODUCT (PUT) ---
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ success: false, error: 'Not Authorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const formData = await request.formData();
    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const description = formData.get('description') as string;
    const category = formData.get('category') as string;
    const file = formData.get('image') as File | null;

    let imageUrl: string | undefined;

    // Check if a new file is being uploaded
    if (file) {
      // 2. Upload new image to Cloudinary
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const uploadResult: any = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: 'cybercart_products' },
          (error, result) => (error ? reject(error) : resolve(result))
        );
        uploadStream.end(buffer);
      });
      imageUrl = uploadResult.secure_url;
      // TODO: Delete old image from Cloudinary
    }

    // Prepare update data
    const updateData: any = { name, price, description, category };
    if (imageUrl) {
      updateData.imageUrl = imageUrl;
    }

    const updatedProduct = await Product.findByIdAndUpdate(params.id, updateData, {
      new: true, // Return the updated document
    });

    if (!updatedProduct) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updatedProduct });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// --- 3. DELETE A PRODUCT ---
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ success: false, error: 'Not Authorized' }, { status: 401 });
  }
  
  try {
    await dbConnect();
    const deletedProduct = await Product.findByIdAndDelete(params.id);
    
    if (!deletedProduct) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }
    
    // TODO: Delete image from Cloudinary
    
    return NextResponse.json({ success: true, message: 'Product deleted' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}