const express = require('express');
const router = express.Router();
const Product = require('../models/product');
const Category = require('../models/category');
const mongoose = require('mongoose');

// Create product
router.post('/', async (req,res) => {
  try {
    const p = new Product(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read list with optional filters: category, attribute (attribute & value), price range via variants
router.get('/', async (req,res) => {
  try {
    const q = {};
    const { category, attribute, value, minPrice, maxPrice } = req.query;

    if (category && mongoose.isValidObjectId(category)) {
      q.categories = category;
    }

    // attribute filter checks top-level attributes map
    if (attribute && value) {
      q['attributes.' + attribute] = value;
    }

    // price range search inside variants uses $elemMatch
    if (minPrice || maxPrice) {
      q.variants = { $elemMatch: {} };
      if (minPrice) q.variants.$elemMatch.price = { $gte: Number(minPrice) };
      if (maxPrice) {
        q.variants.$elemMatch.price = q.variants.$elemMatch.price || {};
        q.variants.$elemMatch.price.$lte = Number(maxPrice);
      }
    }

    const products = await Product.find(q).populate('categories').limit(200);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single product
router.get('/:id', async (req,res) => {
  try {
    const p = await Product.findById(req.params.id).populate('categories');
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update (partial)
router.patch('/:id', async (req,res) => {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req,res) => {
  try {
    const p = await Product.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json({ deleted: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Add review to a product (nested push)
router.post('/:id/reviews', async (req,res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    p.reviews.push(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update a variant (uses positional operator)
router.patch('/:id/variants/:variantId', async (req,res) => {
  try {
    const update = {};
    for (const k in req.body) {
      update['variants.$.' + k] = req.body[k];
    }
    const p = await Product.findOneAndUpdate(
      { _id: req.params.id, 'variants._id': req.params.variantId },
      { $set: update },
      { new: true }
    );
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
