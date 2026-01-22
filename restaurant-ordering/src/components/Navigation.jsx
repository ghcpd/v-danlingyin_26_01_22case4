import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navigation() {
  const { getOrderItemCount } = useApp();
  const itemCount = getOrderItemCount();

  return (
    <nav className="nav">
      <span className="nav-title">🍽️ Restaurant</span>
      <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
        Menu
      </NavLink>
      <NavLink to="/order" className={({ isActive }) => isActive ? 'active' : ''}>
        Order Summary
        {itemCount > 0 && <span className="order-badge">{itemCount}</span>}
      </NavLink>
      <NavLink to="/admin" className={({ isActive }) => isActive ? 'active' : ''}>
        Admin
      </NavLink>
    </nav>
  );
}
