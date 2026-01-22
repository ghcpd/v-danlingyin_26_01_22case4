import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import '../styles/AdminMenuEditor.css';

const AdminMenuEditor = () => {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useRestaurant();
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleEdit = (id) => {
    setEditingId(id);
    setShowAddForm(false);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      deleteMenuItem(id);
    }
  };

  const handleAddNew = () => {
    setShowAddForm(true);
    setEditingId(null);
  };

  return (
    <div className="admin-page">
      <h1>Admin Menu Editor</h1>

      <button className="add-new-btn" onClick={handleAddNew}>
        Add New Menu Item
      </button>

      {showAddForm && (
        <MenuItemForm
          onSubmit={(item) => {
            addMenuItem(item);
            setShowAddForm(false);
          }}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <div className="menu-items-list">
        {menuItems.map(item => (
          <div key={item.id} className="admin-menu-item">
            {editingId === item.id ? (
              <MenuItemForm
                initialData={item}
                onSubmit={(updatedItem) => {
                  updateMenuItem(item.id, updatedItem);
                  setEditingId(null);
                }}
                onCancel={handleCancelEdit}
              />
            ) : (
              <MenuItemDisplay
                item={item}
                onEdit={() => handleEdit(item.id)}
                onDelete={() => handleDelete(item.id)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Display component for a menu item
const MenuItemDisplay = ({ item, onEdit, onDelete }) => {
  return (
    <div className="menu-item-display">
      <div className="item-details">
        <h3>{item.name}</h3>
        <p className="category-tag">{item.category}</p>
        <p className="price">${item.price.toFixed(2)}</p>
      </div>
      <div className="item-actions">
        <button className="edit-btn" onClick={onEdit}>Edit</button>
        <button className="delete-btn" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
};

// Form component for adding/editing menu items
const MenuItemForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      price: '',
      category: ''
    }
  );

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }

    const price = parseFloat(formData.price);
    if (!formData.price || isNaN(price) || price <= 0) {
      newErrors.price = 'Price must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      onSubmit({
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        category: formData.category.trim()
      });
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form className="menu-item-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name *</label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="category">Category *</label>
        <input
          id="category"
          type="text"
          value={formData.category}
          onChange={(e) => handleChange('category', e.target.value)}
          className={errors.category ? 'error' : ''}
          placeholder="e.g., Appetizers, Main Courses, Desserts"
        />
        {errors.category && <span className="error-message">{errors.category}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="price">Price ($) *</label>
        <input
          id="price"
          type="number"
          step="0.01"
          min="0.01"
          value={formData.price}
          onChange={(e) => handleChange('price', e.target.value)}
          className={errors.price ? 'error' : ''}
        />
        {errors.price && <span className="error-message">{errors.price}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="save-btn">
          {initialData ? 'Update' : 'Add'} Item
        </button>
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AdminMenuEditor;
