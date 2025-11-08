/**
 * Simple seeding script for sample data.
 * Run: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/category');
const Product = require('./models/product');
const sample = require('./sample_data.json');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecom_catalog';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to', MONGODB_URI);
  await Category.deleteMany({});
  await Product.deleteMany({});

  // insert categories (preserve provided _id if present)
  const categories = sample.categories.map(c => ({...c}));
  await Category.insertMany(categories);
  console.log('Inserted categories');

  // insert products
  const products = sample.products.map(p => ({...p}));
  await Product.insertMany(products);
  console.log('Inserted products');

  console.log('Done');
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
