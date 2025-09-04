import React, { useState, useEffect } from 'react';
import './Lightbox.css';

function Lightbox({ images, initialIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        goToNext();
      } else if (event.key === 'ArrowLeft') {
        goToPrevious();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, currentIndex]);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  const handleClickOutside = (event) => {
    if (event.target.className === 'lightbox-overlay') {
      onClose();
    }
  };

  return (
    <div className="lightbox-overlay" onClick={handleClickOutside}>
      <div className="lightbox-content">
        <span className="close-button" onClick={onClose}>&times;</span>
        <img src={images[currentIndex]} alt="Full size product" className="lightbox-image" />
        {images.length > 1 && (
          <button className="lightbox-nav prev" onClick={goToPrevious}>&#10094;</button>
        )}
        {images.length > 1 && (
          <button className="lightbox-nav next" onClick={goToNext}>&#10095;</button>
        )}
      </div>
    </div>
  );
}

export default Lightbox;
