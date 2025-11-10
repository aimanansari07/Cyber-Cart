// src/models/Orders.ts
import mongoose, { Document, Schema, Model } from 'mongoose';
import { IProduct } from './Product';

// We need to be more explicit with the types for the frontend
export interface IOrder extends Document {
  _id: string; // Explicitly define _id as a string
  userEmail: string;
  items: Array<{
    product: IProduct;
    quantity: number;
  }>;
  total: number;
  stripePaymentId: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
  createdAt: Date; // Add this
  updatedAt: Date; // Add this
}

const OrderSchema: Schema = new Schema({
  userEmail: { type: String, required: true },
  items: [
    {
      product: { type: Schema.Types.ObjectId, ref: 'Product' },
      quantity: { type: Number, required: true },
    },
  ],
  total: { type: Number, required: true },
  stripePaymentId: { type: String, required: true, unique: true },
  status: { type: String, default: 'Pending' },
}, {
  timestamps: true // This adds createdAt and updatedAt
});

export default (mongoose.models.Order as Model<IOrder>) || mongoose.model<IOrder>('Order', OrderSchema);