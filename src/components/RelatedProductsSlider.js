import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './RelatedProductsSlider.css';

function RelatedProductsSlider({ products }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const productsPerPage = 4; // Number of products to show at once

  const totalPages = Math.ceil(products.length / productsPerPage);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalPages) % totalPages);
  };

  if (!products || products.length === 0) {
    return null; // Don't render if no related products
  }

  const startIndex = currentIndex * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const displayedProducts = products.slice(startIndex, endIndex);

  return (
    <div className="related-products-slider-container">
      <h2>Related Products</h2>
      <div className="slider-content">
        <button onClick={goToPrevious} className="slider-button prev-button">&#10094;</button>
        <div className="products-wrapper">
          {displayedProducts.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/products/${product.id}`}>
                <img src={product.images[0]} alt={product.name} />
                <h3>{product.name}</h3>
              </Link>
              <p>${product.price}</p>
            </div>
          ))}
        </div>
        <button onClick={goToNext} className="slider-button next-button">&#10095;</button>
      </div>
    </div>
  );
}

export default RelatedProductsSlider;
