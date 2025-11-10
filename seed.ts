// seed.ts
import mongoose from 'mongoose';
import { products } from './src/lib/mock-data.ts'; // Added .ts extension
import Product from './src/models/Product.ts';     // Added .ts extension
import 'dotenv/config'; 

const MONGODB_URI = process.env.MONGODB_URI;

const seedDB = async () => {
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined in .env.local');
  }
  
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGODB_URI);
  console.log('Connected!');

  console.log('Deleting existing products...');
  await Product.deleteMany({});
  console.log('Deleted!');

  console.log('Inserting new products...');
  await Product.insertMany(products);
  console.log('Products inserted!');

  console.log('Disconnecting...');
  mongoose.connection.close();
};

seedDB().catch((err) => {
  console.error(err);
  mongoose.connection.close();
});