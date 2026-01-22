import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

// Initial form state
const initialFormState = {
  name: '',
  price: '',
  category: 'Appetizers'
};

export default function AdminPage() {
  const { menuItems, categories, addMenuItem, updateMenuItem, deleteMenuItem } = useApp();
  
  const [formData, setFormData] = useState(initialFormState);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  // Available categories for the form (excluding 'All')
  const availableCategories = categories.filter(c => c !== 'All');

  // Reset form
  const resetForm = () => {
    setFormData(initialFormState);
    setEditingId(null);
    setErrors({});
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Item name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Item name must be at least 2 characters';
    }

    // Price validation
    const price = parseFloat(formData.price);
    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(price)) {
      newErrors.price = 'Price must be a valid number';
    } else if (price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    } else if (price > 9999.99) {
      newErrors.price = 'Price cannot exceed $9999.99';
    }

    // Category validation
    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const itemData = {
      name: formData.name.trim(),
      price: parseFloat(parseFloat(formData.price).toFixed(2)),
      category: formData.category
    };

    if (editingId) {
      updateMenuItem(editingId, itemData);
    } else {
      addMenuItem(itemData);
    }

    resetForm();
  };

  // Handle edit click
  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      price: item.price.toString(),
      category: item.category
    });
    setEditingId(item.id);
    setErrors({});
  };

  // Handle delete click
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      deleteMenuItem(id);
      if (editingId === id) {
        resetForm();
      }
    }
  };

  // Handle cancel edit
  const handleCancel = () => {
    resetForm();
  };

  return (
    <div>
      <h1>Admin Menu Editor</h1>
      
      <div className="admin-container">
        {/* Menu Item Form */}
        <div className="card admin-form">
          <h2>{editingId ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Item Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
                placeholder="Enter item name"
                maxLength={100}
              />
              {errors.name && <div className="error-message">{errors.name}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="price">Price ($) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={errors.price ? 'error' : ''}
                placeholder="0.00"
                step="0.01"
                min="0.01"
                max="9999.99"
              />
              {errors.price && <div className="error-message">{errors.price}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={errors.category ? 'error' : ''}
              >
                {availableCategories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && <div className="error-message">{errors.category}</div>}
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn btn-success">
                {editingId ? 'Update Item' : 'Add Item'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Menu Items List */}
        <div className="card">
          <h2>Current Menu Items ({menuItems.length})</h2>
          
          {menuItems.length === 0 ? (
            <p style={{ color: '#7f8c8d', padding: '20px 0' }}>
              No menu items yet. Add your first item!
            </p>
          ) : (
            <div className="menu-list">
              {menuItems.map(item => (
                <div key={item.id} className="menu-list-item">
                  <div className="menu-list-item-info">
                    <div className="menu-list-item-name">{item.name}</div>
                    <div className="menu-list-item-details">
                      {item.category} • ${item.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="menu-list-item-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Note about no persistence - as per constraints */}
      <div className="card" style={{ marginTop: '20px', background: '#d4edda', color: '#155724' }}>
        <p><strong>Note:</strong> Changes are stored in memory only. Data will reset when the page is refreshed (no persistence as per requirements).</p>
      </div>
    </div>
  );
}
