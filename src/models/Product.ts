// src/models/Product.ts
import mongoose, { Document, Schema } from 'mongoose';

// This interface defines the structure for TypeScript
export interface IProduct extends Document {
  _id: string; // <-- THIS IS THE FIX
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
}

// This is the actual Mongoose schema
const ProductSchema: Schema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  category: { type: String, required: true },
});

// This prevents Mongoose from redefining the model
export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);