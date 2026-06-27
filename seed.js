require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  { name: "iPhone 15 Pro", price: 274999, category: "Phones", rating: 4.8, reviews: 230, badge: "New", stock: 15,
    images: ["https://images.unsplash.com/photo-1695048133142-1a20484429c2?w=400&q=80","https://images.unsplash.com/photo-1696446702183-a6b4e3b52e16?w=400&q=80","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&q=80"],
    description: "Apple ka latest flagship phone with titanium design" },
  { name: "Samsung Galaxy S24", price: 229999, category: "Phones", rating: 4.6, reviews: 180, stock: 20,
    images: ["https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80","https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&q=80"],
    description: "Samsung ka top Android phone" },
  { name: "Sony WH-1000XM5", price: 69999, category: "Audio", rating: 4.9, reviews: 450, badge: "Hot", stock: 30,
    images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80","https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"],
    description: "Best noise cancelling headphones" },
  { name: "MacBook Air M3", price: 449999, category: "Laptops", rating: 4.9, reviews: 320, badge: "New", stock: 10,
    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80","https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80"],
    description: "Apple M3 chip wala ultra-thin laptop" },
  { name: "Dell XPS 15", price: 379999, category: "Laptops", rating: 4.7, reviews: 210, stock: 8,
    images: ["https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80"],
    description: "Professional grade laptop" },
  { name: "iPad Pro 13", price: 299999, category: "Tablets", rating: 4.8, reviews: 190, stock: 12,
    images: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80"],
    description: "Most powerful iPad ever" },
  { name: "AirPods Pro 2", price: 64999, category: "Audio", rating: 4.7, reviews: 560, stock: 25,
    images: ["https://images.unsplash.com/photo-1588156979435-379b9d802b0a?w=400&q=80"],
    description: "Apple earbuds with active noise cancellation" },
  { name: "Samsung 4K TV 55\"", price: 189999, category: "TVs", rating: 4.5, reviews: 340, stock: 6,
    images: ["https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&q=80"],
    description: "Crystal clear 4K display" },
  { name: "PlayStation 5", price: 149999, category: "Gaming", rating: 4.9, reviews: 890, badge: "Hot", stock: 5,
    images: ["https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&q=80"],
    description: "Sony ka latest gaming console" },
  { name: "Apple Watch S9", price: 74999, category: "Wearables", rating: 4.6, reviews: 275, stock: 18,
    images: ["https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80"],
    description: "Smart watch with health tracking" },
  { name: "Canon EOS R6", price: 339999, category: "Cameras", rating: 4.8, reviews: 145, stock: 7,
    images: ["https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80"],
    description: "Professional mirrorless camera" },
  { name: "Xbox Series X", price: 119999, category: "Gaming", rating: 4.7, reviews: 620, stock: 9,
    images: ["https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&q=80"],
    description: "Microsoft ka powerful gaming console" },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // Pehle sab clear karo
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Old data clear ho gaya');

    // Products add karo
    await Product.insertMany(products);
    console.log('📦 12 Products add ho gaye');

    // Admin user banao
    await User.create({
      name: 'Admin',
      email: 'admin@techzone.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('👤 Admin user ban gaya: admin@techzone.com / admin123');

    console.log('\n✅ Database seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
};

seedDB();
