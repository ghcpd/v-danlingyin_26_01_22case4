import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import '../styles/OrderSummary.css';

const OrderSummary = () => {
  const { menuItems, orderItems, updateOrderItemQuantity, removeFromOrder, getOrderTotal } = useRestaurant();

  // Get full order details with menu item information
  const orderDetails = orderItems.map(orderItem => {
    const menuItem = menuItems.find(item => item.id === orderItem.menuItemId);
    return {
      ...orderItem,
      menuItem,
      subtotal: menuItem ? menuItem.price * orderItem.quantity : 0
    };
  });

  const total = getOrderTotal();

  // Handle quantity change
  const handleQuantityChange = (menuItemId, newQuantity) => {
    const quantity = parseInt(newQuantity, 10);
    // Enforce: quantity cannot be less than 1
    if (quantity >= 1) {
      updateOrderItemQuantity(menuItemId, quantity);
    }
  };

  if (orderItems.length === 0) {
    return (
      <div className="order-summary-page">
        <h1>Order Summary</h1>
        <div className="empty-order">
          <p>Your order is empty.</p>
          <p>Add items from the menu to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-summary-page">
      <h1>Order Summary</h1>

      <div className="order-items">
        {orderDetails.map(({ menuItemId, quantity, menuItem, subtotal }) => (
          <div key={menuItemId} className="order-item">
            <div className="order-item-info">
              <h3>{menuItem?.name || 'Unknown Item'}</h3>
              <p className="item-price">${menuItem?.price.toFixed(2)} each</p>
            </div>

            <div className="order-item-controls">
              <div className="quantity-control">
                <label htmlFor={`order-qty-${menuItemId}`}>Qty:</label>
                <input
                  id={`order-qty-${menuItemId}`}
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => handleQuantityChange(menuItemId, e.target.value)}
                  className="quantity-input"
                />
              </div>

              <div className="subtotal">
                ${subtotal.toFixed(2)}
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromOrder(menuItemId)}
                aria-label="Remove item"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="order-total">
        <h2>Total: ${total.toFixed(2)}</h2>
      </div>

      <div className="order-note">
        <p><em>Note: This is a demo application. No payment or persistence functionality is included.</em></p>
      </div>
    </div>
  );
};

export default OrderSummary;
