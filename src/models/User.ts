// src/models/User.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name?: string;
  email?: string;
  image?: string;
  password?: string;
  role?: 'user' | 'admin'; // <-- ADD THIS LINE
}

const UserSchema: Schema = new Schema({
  name: { type: String },
  email: { type: String, unique: true },
  image: { type: String },
  password: { type: String },
  role: { type: String, default: 'user' }, // <-- ADD THIS LINE
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);