import React from 'react';
import './Banner.css';

function Banner({ title }) {
  return (
    <div className="banner-container">
      <h2>{title}</h2>
    </div>
  );
}

export default Banner;
