import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { RestaurantProvider, useRestaurant } from './context/RestaurantContext';
import Menu from './pages/Menu';
import OrderSummary from './pages/OrderSummary';
import AdminMenuEditor from './pages/AdminMenuEditor';
import './styles/App.css';

function App() {
  return (
    <Router>
      <RestaurantProvider>
        <div className="app">
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Menu />} />
              <Route path="/order" element={<OrderSummary />} />
              <Route path="/admin" element={<AdminMenuEditor />} />
            </Routes>
          </main>
        </div>
      </RestaurantProvider>
    </Router>
  );
}

// Navigation component with order badge
const Navigation = () => {
  const { orderItems, getOrderTotal } = useRestaurant();
  const totalItems = orderItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = getOrderTotal();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h1>🍽️ Restaurant</h1>
      </div>
      
      <div className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Menu
        </NavLink>
        
        <NavLink 
          to="/order" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Order
          {totalItems > 0 && (
            <span className="order-badge">
              {totalItems}
            </span>
          )}
        </NavLink>
        
        <NavLink 
          to="/admin" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Admin
        </NavLink>
      </div>

      {totalItems > 0 && (
        <div className="nav-total">
          Total: ${total.toFixed(2)}
        </div>
      )}
    </nav>
  );
};

export default App;
