import React, { createContext, useContext, useState } from 'react';
import { INITIAL_MENU_ITEMS } from '../data/mockData';

const RestaurantContext = createContext();

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used within RestaurantProvider');
  }
  return context;
};

export const RestaurantProvider = ({ children }) => {
  // Menu items state (for admin editing)
  const [menuItems, setMenuItems] = useState(INITIAL_MENU_ITEMS);
  
  // Order state - array of { menuItemId, quantity }
  const [orderItems, setOrderItems] = useState([]);

  // Add item to order or increase quantity if already exists
  const addToOrder = (menuItemId) => {
    setOrderItems(prev => {
      const existingItem = prev.find(item => item.menuItemId === menuItemId);
      
      if (existingItem) {
        // Increase quantity
        return prev.map(item =>
          item.menuItemId === menuItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add new item with quantity 1
        return [...prev, { menuItemId, quantity: 1 }];
      }
    });
  };

  // Update quantity of an order item (enforce minimum of 1)
  const updateOrderItemQuantity = (menuItemId, quantity) => {
    // Enforce constraint: quantity cannot be less than 1
    if (quantity < 1) {
      return;
    }
    
    setOrderItems(prev =>
      prev.map(item =>
        item.menuItemId === menuItemId
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove item from order
  const removeFromOrder = (menuItemId) => {
    setOrderItems(prev => prev.filter(item => item.menuItemId !== menuItemId));
  };

  // Get order total
  const getOrderTotal = () => {
    return orderItems.reduce((total, orderItem) => {
      const menuItem = menuItems.find(item => item.id === orderItem.menuItemId);
      return total + (menuItem ? menuItem.price * orderItem.quantity : 0);
    }, 0);
  };

  // Admin functions for menu management
  const addMenuItem = (menuItem) => {
    const newId = Math.max(...menuItems.map(item => item.id), 0) + 1;
    setMenuItems(prev => [...prev, { ...menuItem, id: newId }]);
  };

  const updateMenuItem = (id, updatedItem) => {
    setMenuItems(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updatedItem } : item))
    );
  };

  const deleteMenuItem = (id) => {
    setMenuItems(prev => prev.filter(item => item.id !== id));
    // Also remove from order if it exists
    removeFromOrder(id);
  };

  const value = {
    menuItems,
    orderItems,
    addToOrder,
    updateOrderItemQuantity,
    removeFromOrder,
    getOrderTotal,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
  };

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  );
};
