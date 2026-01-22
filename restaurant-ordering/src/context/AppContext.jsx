import React, { createContext, useContext, useState, useCallback } from 'react';
import { initialMenuItems, categories } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Menu items state (for admin editing)
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  
  // Order items state: { menuItemId: quantity }
  const [orderItems, setOrderItems] = useState({});
  
  // Notification state
  const [notification, setNotification] = useState(null);

  // Show notification helper
  const showNotification = useCallback((message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  }, []);

  // Add item to order
  const addToOrder = useCallback((menuItemId) => {
    setOrderItems(prev => ({
      ...prev,
      [menuItemId]: (prev[menuItemId] || 0) + 1
    }));
    const item = menuItems.find(m => m.id === menuItemId);
    showNotification(`Added ${item?.name} to order`);
  }, [menuItems, showNotification]);

  // Update quantity in order (enforces minimum of 1)
  const updateQuantity = useCallback((menuItemId, newQuantity) => {
    // Enforce quantity cannot be less than 1
    if (newQuantity < 1) {
      return; // Do nothing if trying to go below 1
    }
    
    setOrderItems(prev => ({
      ...prev,
      [menuItemId]: newQuantity
    }));
  }, []);

  // Remove item from order
  const removeFromOrder = useCallback((menuItemId) => {
    setOrderItems(prev => {
      const updated = { ...prev };
      delete updated[menuItemId];
      return updated;
    });
    const item = menuItems.find(m => m.id === menuItemId);
    showNotification(`Removed ${item?.name} from order`);
  }, [menuItems, showNotification]);

  // Clear entire order
  const clearOrder = useCallback(() => {
    setOrderItems({});
    showNotification('Order cleared');
  }, [showNotification]);

  // Calculate order total (real-time)
  const getOrderTotal = useCallback(() => {
    return Object.entries(orderItems).reduce((total, [menuItemId, quantity]) => {
      const item = menuItems.find(m => m.id === parseInt(menuItemId));
      return total + (item ? item.price * quantity : 0);
    }, 0);
  }, [orderItems, menuItems]);

  // Get order items with details
  const getOrderDetails = useCallback(() => {
    return Object.entries(orderItems).map(([menuItemId, quantity]) => {
      const item = menuItems.find(m => m.id === parseInt(menuItemId));
      return item ? { ...item, quantity } : null;
    }).filter(Boolean);
  }, [orderItems, menuItems]);

  // Get total item count in order
  const getOrderItemCount = useCallback(() => {
    return Object.values(orderItems).reduce((sum, qty) => sum + qty, 0);
  }, [orderItems]);

  // Admin: Add new menu item
  const addMenuItem = useCallback((newItem) => {
    const id = Math.max(...menuItems.map(m => m.id), 0) + 1;
    const itemWithId = { ...newItem, id };
    setMenuItems(prev => [...prev, itemWithId]);
    showNotification(`Added "${newItem.name}" to menu`);
    return itemWithId;
  }, [menuItems, showNotification]);

  // Admin: Update menu item
  const updateMenuItem = useCallback((id, updates) => {
    setMenuItems(prev => 
      prev.map(item => item.id === id ? { ...item, ...updates } : item)
    );
    showNotification(`Updated menu item`);
  }, [showNotification]);

  // Admin: Delete menu item
  const deleteMenuItem = useCallback((id) => {
    const item = menuItems.find(m => m.id === id);
    setMenuItems(prev => prev.filter(item => item.id !== id));
    // Also remove from order if present
    setOrderItems(prev => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
    showNotification(`Deleted "${item?.name}" from menu`);
  }, [menuItems, showNotification]);

  const value = {
    // Menu data
    menuItems,
    categories,
    
    // Order state and actions
    orderItems,
    addToOrder,
    updateQuantity,
    removeFromOrder,
    clearOrder,
    getOrderTotal,
    getOrderDetails,
    getOrderItemCount,
    
    // Admin actions
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    
    // Notification
    notification,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
