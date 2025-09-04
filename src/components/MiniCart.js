import React from 'react';
import { Link } from 'react-router-dom';
import './MiniCart.css';

const MiniCart = React.forwardRef(({ cart, isOpen }, ref) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`mini-cart ${isOpen ? 'open' : ''}`} ref={ref}>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map(item => (
              <li key={item.id} className="mini-cart-item">
                <img src={item.images[0]?.src} alt={item.name} />
                <div className="mini-cart-item-details">
                  <p className="mini-cart-item-name">{item.name}</p>
                  {(item.selectedColor || item.selectedSize) && (
                    <p className="mini-cart-item-option">
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                      {item.selectedColor && item.selectedSize && ', '}
                      {item.selectedSize && `Size: ${item.selectedSize}`}
                    </p>
                  )}
                  <p className="mini-cart-item-price">${item.price.toFixed(2)} x {item.quantity}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mini-cart-total">
            <p>Total ({totalItems} items): ${totalPrice.toFixed(2)}</p>
            <div className="mini-cart-buttons">
              <Link to="/cart">
                <button>View Cart</button>
              </Link>
              <Link to="/checkout">
                <button>Checkout</button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
});

export default MiniCart;
