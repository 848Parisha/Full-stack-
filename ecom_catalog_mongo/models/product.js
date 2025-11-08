const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Nested schema for product variant
const VariantSchema = new Schema({
  sku: { type: String, required: true },
  price: { type: Number, required: true },
  attributes: { type: Map, of: String }, // e.g., { color: 'red', size: 'M' }
  inventory: {
    quantity: { type: Number, default: 0 },
    warehouseLocation: { type: String }
  }
}, { _id: true });

// Nested schema for reviews
const ReviewSchema = new Schema({
  user: { type: String },
  rating: { type: Number, min: 1, max: 5 },
  comment: { type: String },
  createdAt: { type: Date, default: Date.now }
}, { _id: true });

const ProductSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  slug: { type: String, required: true, unique: true },
  categories: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
  attributes: { type: Map, of: String }, // top-level attributes
  variants: [VariantSchema], // nested array of variants
  reviews: [ReviewSchema],   // nested array of reviews
  meta: {
    brand: String,
    tags: [String]
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);
