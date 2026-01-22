import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation';
import Notification from './components/Notification';
import MenuPage from './pages/MenuPage';
import OrderSummaryPage from './pages/OrderSummaryPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app">
          <Navigation />
          <Routes>
            <Route path="/" element={<MenuPage />} />
            <Route path="/order" element={<OrderSummaryPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
          <Notification />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
