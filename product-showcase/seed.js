// Run this script once to seed products into MongoDB
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const products = require('./data/products');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/productdb';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to MongoDB for seeding');
    await Product.deleteMany({});         // clear collection
    await Product.insertMany(products);   // add sample products
    console.log('Seed completed: inserted', products.length, 'products');
    await mongoose.disconnect();
    process.exit(0);
  })
  .catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
  });
