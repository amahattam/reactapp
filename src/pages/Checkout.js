import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Checkout({ cart, clearCart }) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your cart is empty. Please add items before checking out.');
      navigate('/products');
      return;
    }

    console.log('Order Details:', {
      customerInfo: formData,
      cartItems: cart,
      totalAmount: total,
      paymentMethod: 'Cash on Delivery',
    });

    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your purchase. Your order will be delivered soon.</p>
        <button onClick={() => navigate('/')}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Checkout</h1>
      <h2>Order Summary</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty. Please add items to proceed to checkout.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} style={{ borderBottom: '1px dashed #eee', padding: '5px 0' }}>
              <p>{item.name} x {item.quantity} - ${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
        </div>
      )}

      <h2>Customer Information</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="address">Address:</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </div>

        <h2>Payment Method</h2>
        <div style={{ marginBottom: '20px' }}>
          <input
            type="radio"
            id="cod"
            name="paymentMethod"
            value="Cash on Delivery"
            checked
            readOnly
            style={{ marginRight: '5px' }}
          />
          <label htmlFor="cod">Cash on Delivery</label>
        </div>

        <button type="submit" disabled={cart.length === 0}>Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
