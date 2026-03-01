import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import ContactForm from './Component/Contac/Contact.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ProtectedRoute from './Component/ProtectedRoute.jsx';
import ConstructionQuote from './pages/ConstructionQuote.jsx';
import SavedOrders from './pages/SavedOrders.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/contact" element={<ContactForm />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 

      />
      <Route 
        path="/ConstructionQuote" 
        element={
          <ProtectedRoute>
            <ConstructionQuote />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/saved-orders" 
        element={
          <ProtectedRoute>
            <SavedOrders />
          </ProtectedRoute>
        } 
      />
    </Routes>
  </BrowserRouter>
);