import React, { useState } from 'react';
import './ProductImageSlider.css';
import Lightbox from './Lightbox';

function ProductImageSlider({ images }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  const openLightbox = () => {
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  if (!images || images.length === 0) {
    return <div>No images available.</div>;
  }

  return (
    <div className="product-image-slider-container">
      <img
        src={images[currentImageIndex]}
        alt="Product"
        className="product-main-image"
        onClick={openLightbox}
      />
      {images.length > 1 && (
        <div className="slider-controls">
          <button onClick={goToPrevious} className="slider-button prev-button">&#10094;</button>
          <button onClick={goToNext} className="slider-button next-button">&#10095;</button>
        </div>
      )}
      {images.length > 1 && (
        <div className="thumbnail-pagination">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className={`thumbnail-image ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </div>
      )}
      {isLightboxOpen && (
        <Lightbox
          images={images}
          initialIndex={currentImageIndex}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
}

export default ProductImageSlider;
