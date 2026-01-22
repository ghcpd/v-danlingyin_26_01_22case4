import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function OrderSummaryPage() {
  const { 
    getOrderDetails, 
    getOrderTotal, 
    updateQuantity, 
    removeFromOrder, 
    clearOrder 
  } = useApp();
  const navigate = useNavigate();

  const orderDetails = getOrderDetails();
  const total = getOrderTotal();

  if (orderDetails.length === 0) {
    return (
      <div>
        <h1>Order Summary</h1>
        <div className="card empty-order">
          <h2>Your order is empty</h2>
          <p>Add some delicious items from our menu!</p>
          <button 
            className="btn btn-primary" 
            style={{ marginTop: '20px' }}
            onClick={() => navigate('/')}
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1>Order Summary</h1>
      
      <div className="card">
        <div className="order-items">
          {orderDetails.map(item => (
            <div key={item.id} className="order-item">
              <div className="order-item-info">
                <div className="order-item-name">{item.name}</div>
                <div className="order-item-price">
                  ${item.price.toFixed(2)} × {item.quantity}
                </div>
              </div>
              
              <div className="quantity-controls">
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  title={item.quantity <= 1 ? "Quantity cannot be less than 1. Use remove button instead." : "Decrease quantity"}
                >
                  −
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              
              <span className="order-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              
              <button 
                className="btn btn-danger"
                onClick={() => removeFromOrder(item.id)}
                title="Remove item from order"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        
        {/* Order Total - Updates in real-time */}
        <div className="order-total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
        <button 
          className="btn btn-secondary"
          onClick={() => navigate('/')}
        >
          Continue Ordering
        </button>
        <button 
          className="btn btn-danger"
          onClick={clearOrder}
        >
          Clear Order
        </button>
      </div>
      
      {/* Note about no payment - as per constraints */}
      <div className="card" style={{ marginTop: '20px', background: '#fff3cd', color: '#856404' }}>
        <p><strong>Note:</strong> This is a demo application. Payment functionality is not implemented as per requirements.</p>
      </div>
    </div>
  );
}
