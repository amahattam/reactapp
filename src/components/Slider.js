import React, { useState, useEffect, useCallback } from 'react';
import './Slider.css';
import image1 from '../images/gallery1.jpg';
import image2 from '../images/gallery2.jpg';
import image3 from '../images/gallery3.jpg';
import image4 from '../images/gallery4.jpg';
import image5 from '../images/gallery5.jpg';
import image6 from '../images/gallery6.jpg';

const images = [image1, image2, image3, image4, image5, image6];

function Slider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % images.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex(prevIndex => (prevIndex - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="slider">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Slide ${index + 1}`}
          className={index === currentIndex ? 'slider-image active' : 'slider-image'}
        />
      ))}
      <button className="prev" onClick={prevSlide}>&#10094;</button>
      <button className="next" onClick={nextSlide}>&#10095;</button>
    </div>
  );
}

export default Slider;
