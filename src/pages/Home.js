 import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slider from '../components/Slider';

function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingProductId, setLoadingProductId] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/products?per_page=4');
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    setLoadingProductId(product.id);
    setTimeout(() => {
      addToCart(product);
      setLoadingProductId(null);
    }, 1000); // Simulate a 1-second delay
  };

  return (
    <div>
      <Slider />
      <h1>Welcome to our E-commerce Store!</h1>
      <p>Browse our amazing products.</p>

      <h2>Featured Products</h2>
      {loading ? (
        <p>Loading products...</p>
      ) : error ? (
        <p>Error fetching products: {error.message}</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/products/${product.id}`}>
                <img src={product.images[0]?.src} alt={product.name} />
                <h3>{product.name}</h3>
              </Link>
              <p>${product.price}</p>
              <button onClick={() => handleAddToCart(product)} disabled={loadingProductId === product.id}>
                {loadingProductId === product.id ? <span className="loader"></span> : 'Add to Cart'}
              </button>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '30px' }}>
        <Link to="/products">
          <button>View All Products</button>
        </Link>
      </div>
    </div>
  );
}
export default Home;