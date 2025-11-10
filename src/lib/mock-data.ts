// src/lib/mock-data.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
}

// These URLs now point to the files inside your `public/images` folder
export const products: Product[] = [
  { id: 1, name: 'Astro-Hoodie', price: 89.99, description: 'A comfortable hoodie featuring a stunning nebula print.', imageUrl: '/images/hoodie.jpg', category: 'Apparel'},
  { id: 2, name: 'Quantum Sneakers', price: 129.99, description: 'Lightweight sneakers with self-lacing technology.', imageUrl: '/images/sneakers.jpg', category: 'Footwear'},
  { id: 3, name: 'Holographic Backpack', price: 99.50, description: 'A stylish and durable backpack with a holographic finish.', imageUrl: '/images/backpack.jpg', category: 'Accessories'},
  { id: 4, name: 'Smart Watch Nova', price: 249.00, description: 'A next-gen smart watch with a transparent OLED display.', imageUrl: '/images/watch.jpg', category: 'Electronics'},
  { id: 5, name: 'RGB Gaming Mouse', price: 59.99, description: 'High-precision gaming mouse with customizable lighting.', imageUrl: '/images/mouse.jpg', category: 'Electronics'},
  { id: 6, name: 'Stealth Bomber Jacket', price: 180.00, description: 'A minimalist bomber jacket made from water-resistant material.', imageUrl: '/images/jacket.jpg', category: 'Apparel'},
  { id: 7, name: 'Wireless ANC Headphones', price: 199.00, description: 'Immerse yourself with active noise-cancelling headphones.', imageUrl: '/images/headphones.jpg', category: 'Electronics'},
  { id: 8, name: 'Floating Bonsai Pot', price: 120.00, description: 'A magical, levitating plant pot that rotates 360 degrees.', imageUrl: '/images/bonsai.jpg', category: 'Home Goods'},
  { id: 9, name: 'Carbon Fiber Wallet', price: 49.99, description: 'A slim, minimalist wallet with RFID blocking technology.', imageUrl: '/images/wallet.jpg', category: 'Accessories'},
  { id: 10, name: 'Mechanical Keyboard', price: 150.00, description: 'A tactile mechanical keyboard with hot-swappable switches.', imageUrl: '/images/keyboard.jpg', category: 'Electronics'},
  { id: 11, name: 'Smart Water Bottle', price: 65.00, description: 'Tracks your intake and glows to remind you to hydrate.', imageUrl: '/images/bottle.jpg', category: 'Gadgets'},
  { id: 12, name: 'Futuristic Sunglasses', price: 75.00, description: 'Cyberpunk-inspired sunglasses with a frameless design.', imageUrl: '/images/sunglasses.jpg', category: 'Accessories'},
];