import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError('Failed to fetch products');
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      {products.map(p => (
        <div key={p.id} style={{ border: '1px solid #ddd', margin: '10px', padding: '10px', borderRadius: '8px' }}>
          <h3>{p.name}</h3>
          <p>Price: ${p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
