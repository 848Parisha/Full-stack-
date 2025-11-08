require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const productRoutes = require('./routes/products');

const app = express();
app.use(bodyParser.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecom_catalog';
const PORT = process.env.PORT || 3000;

mongoose.connect(MONGODB_URI)
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

app.use('/products', productRoutes);

app.get('/', (req,res) => res.send('E-commerce Catalog API'));

app.listen(PORT, ()=> console.log(`Server listening on port ${PORT}`));
