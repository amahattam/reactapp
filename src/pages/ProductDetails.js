import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductImageSlider from '../components/ProductImageSlider';
import RelatedProductsSlider from '../components/RelatedProductsSlider';

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState({});

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:3001/api/products/${id}`);
        const data = await response.json();
        const productWithNumericPrice = { ...data, price: parseFloat(data.price) };
        setProduct(productWithNumericPrice);
        if (data.attributes) {
          const initialOptions = {};
          data.attributes.forEach(attr => {
            initialOptions[attr.name] = attr.options[0];
          });
          setSelectedOptions(initialOptions);
        }
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product) {
      const fetchRelatedProducts = async () => {
        const categoryIds = product.categories.map(c => c.id).join(',');
        if (categoryIds) {
          try {
            const response = await fetch(`http://localhost:3001/api/products?category=${categoryIds}&per_page=5&exclude[]=${product.id}`);
            const data = await response.json();
            setRelatedProducts(data);
          } catch (error) {
            console.error('Error fetching related products:', error);
          }
        }
      };

      fetchRelatedProducts();
    }
  }, [product]);

  const handleOptionChange = (attributeName, value) => {
    setSelectedOptions(prev => ({ ...prev, [attributeName]: value }));
  };

  const handleAddToCart = () => {
    setIsLoading(true);
    const productToAdd = { ...product, selectedOptions };
    setTimeout(() => {
      addToCart(productToAdd);
      setIsLoading(false);
    }, 1000); // Simulate a 1-second delay
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!product) {
    return <div>Product not found!</div>;
  }

  return (
    <>
      <div className="product-details-container">
        <div className="product-details-left">
          <ProductImageSlider images={product.images.map(img => img.src)} />
        </div>
        <div className="product-details-right">
          <h1>{product.name}</h1>
          <p><strong>Categories:</strong> {product.categories.map(c => c.name).join(', ')}</p>
          <p><strong>Price:</strong> ${product.price}</p>
          <div dangerouslySetInnerHTML={{ __html: product.description }} />

          {product.attributes && product.attributes.map(attr => (
            <div key={attr.id} className="product-options">
              <label><strong>{attr.name}:</strong></label>
              <select onChange={(e) => handleOptionChange(attr.name, e.target.value)} value={selectedOptions[attr.name]}>
                {attr.options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          ))}

          <button onClick={handleAddToCart} disabled={isLoading}>
            {isLoading ? <span className="loader"></span> : 'Add to Cart'}
          </button>
        </div>
      </div>
      <div className="product-big-description">
        <h2>Product Overview</h2>
        <div dangerouslySetInnerHTML={{ __html: product.description }} />
      </div>
      {relatedProducts.length > 0 && (
        <RelatedProductsSlider products={relatedProducts} />
      )}
    </>
  );
}

export default ProductDetails;