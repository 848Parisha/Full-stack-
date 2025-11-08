# E-commerce Catalog (MongoDB nested document example)

This sample project demonstrates an e-commerce catalog using MongoDB with nested document structures (products with variants, reviews, inventory, and categories).

Contents:
- server.js: Express server and example endpoints
- models/product.js: Mongoose schema for Product (nested documents)
- models/category.js: Mongoose schema for Category
- routes/products.js: Product CRUD + nested queries
- seed.js: Script to seed sample data into MongoDB
- sample_data.json: Example documents usable for import
- package.json: Node dependencies and scripts
- .env.sample: Environment variable examples
- .gitignore

Quick start (assumes you have Node.js and MongoDB running):

1. Copy `.env.sample` to `.env` and set MONGODB_URI.
2. npm install
3. npm run seed   # seeds sample data
4. npm start      # starts server on PORT (default 3000)

Example endpoints:
- GET /products
- GET /products/:id
- POST /products
- PATCH /products/:id
- DELETE /products/:id
- GET /categories
- GET /products?category=categoryId
- GET /products?attribute=color&value=red

Notes:
- This is a minimal, instructional example and not production hardened.
- Expand validation, auth, error handling for real apps.
