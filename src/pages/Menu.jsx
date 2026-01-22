import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import '../styles/Menu.css';

const Menu = () => {
  const { menuItems, orderItems, addToOrder, updateOrderItemQuantity } = useRestaurant();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Get unique categories
  const categories = ['All', ...new Set(menuItems.map(item => item.category))];

  // Filter items by category
  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  // Get quantity in order for a specific menu item
  const getItemQuantity = (menuItemId) => {
    const orderItem = orderItems.find(item => item.menuItemId === menuItemId);
    return orderItem ? orderItem.quantity : 0;
  };

  // Handle quantity change
  const handleQuantityChange = (menuItemId, newQuantity) => {
    const quantity = parseInt(newQuantity, 10);
    // Enforce: quantity cannot be less than 1
    if (quantity >= 1) {
      updateOrderItemQuantity(menuItemId, quantity);
    }
  };

  // Group items by category for display
  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="menu-page">
      <h1>Menu</h1>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items by Category */}
      <div className="menu-content">
        {selectedCategory === 'All' ? (
          // Show all items grouped by category
          Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} className="category-section">
              <h2>{category}</h2>
              <div className="menu-items-grid">
                {items.map(item => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    quantity={getItemQuantity(item.id)}
                    onAdd={() => addToOrder(item.id)}
                    onQuantityChange={(qty) => handleQuantityChange(item.id, qty)}
                  />
                ))}
              </div>
            </div>
          ))
        ) : (
          // Show items for selected category
          <div className="menu-items-grid">
            {filteredItems.map(item => (
              <MenuItem
                key={item.id}
                item={item}
                quantity={getItemQuantity(item.id)}
                onAdd={() => addToOrder(item.id)}
                onQuantityChange={(qty) => handleQuantityChange(item.id, qty)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// MenuItem component
const MenuItem = ({ item, quantity, onAdd, onQuantityChange }) => {
  return (
    <div className="menu-item-card">
      <div className="item-info">
        <h3>{item.name}</h3>
        <p className="item-price">${item.price.toFixed(2)}</p>
      </div>
      
      <div className="item-actions">
        {quantity === 0 ? (
          <button className="add-btn" onClick={onAdd}>
            Add to Order
          </button>
        ) : (
          <div className="quantity-controls">
            <label htmlFor={`qty-${item.id}`}>Quantity:</label>
            <input
              id={`qty-${item.id}`}
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => onQuantityChange(e.target.value)}
              className="quantity-input"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
