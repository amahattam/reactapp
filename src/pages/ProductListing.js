import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ProductListing({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingProductId, setLoadingProductId] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/products');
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

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <h1>Products</h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
            <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <img
                src={product.images[0]?.src}
                alt={product.name}
                style={{ width: '100%', height: '150px', objectFit: 'cover' }}
              />
              <h3>{product.name}</h3>
            </Link>
            <p><strong>Categories:</strong> {product.categories.map(c => c.name).join(', ')}</p>
            <p>${product.price}</p>
            <button onClick={() => handleAddToCart(product)} disabled={loadingProductId === product.id}>
              {loadingProductId === product.id ? <span className="loader"></span> : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductListing;
