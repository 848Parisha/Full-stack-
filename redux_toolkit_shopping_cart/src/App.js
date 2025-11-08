import React from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🛒 Redux Toolkit Shopping Cart</h1>
      <div style={{ display: 'flex', gap: '40px' }}>
        <ProductList />
        <Cart />
      </div>
    </div>
  );
}

export default App;
