import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function MenuPage() {
  const { menuItems, categories, orderItems, addToOrder, updateQuantity } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter menu items by category
  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  // Get quantity of item in current order
  const getItemQuantity = (itemId) => orderItems[itemId] || 0;

  return (
    <div>
      <h1>Our Menu</h1>
      
      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map(category => (
          <button
            key={category}
            className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="menu-grid">
        {filteredItems.length === 0 ? (
          <div className="card">
            <p>No items in this category.</p>
          </div>
        ) : (
          filteredItems.map(item => {
            const quantity = getItemQuantity(item.id);
            const isInOrder = quantity > 0;

            return (
              <div key={item.id} className="menu-item">
                <div className="menu-item-header">
                  <span className="menu-item-name">{item.name}</span>
                  <span className="menu-item-price">${item.price.toFixed(2)}</span>
                </div>
                <div className="menu-item-category">{item.category}</div>
                
                <div className="menu-item-controls">
                  {isInOrder ? (
                    <div className="quantity-controls">
                      <button
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, quantity - 1)}
                        disabled={quantity <= 1}
                        title={quantity <= 1 ? "Quantity cannot be less than 1" : "Decrease quantity"}
                      >
                        −
                      </button>
                      <span className="quantity-value">{quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button 
                      className="btn btn-primary"
                      onClick={() => addToOrder(item.id)}
                    >
                      Add to Order
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
