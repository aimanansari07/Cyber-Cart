// src/types.ts
export interface Product {
  _id: string; // MongoDB uses _id
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
}