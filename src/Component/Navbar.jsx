// components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Menu, X, User, ChevronDown, LogOut, Settings, LayoutDashboard, UserPlus, Mail, Phone, MapPin } from "lucide-react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ConstructionQuote from "../pages/ConstructionQuote";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Check authentication status on component mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const response = await axios.get('http://localhost:5000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        
        if (response.data.success || response.data) {
          setIsLoggedIn(true);
          setUser(response.data.user || response.data);
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    setAccountDropdownOpen(false);
    navigate('/');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.account-dropdown')) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="font-sans relative overflow-hidden">
      <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur shadow-lg border-b border-gray-100">
        <div className="flex items-center justify-between px-4 md:px-10 py-3">
          <Link to="/" className="transform hover:scale-105 transition-transform duration-300">
            <img src={logo} alt="Zuhouz Logo" className="h-8 md:h-10" />
          </Link>

          <nav className="hidden md:flex space-x-8 text-base font-semibold">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-all duration-300 relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-all duration-300 relative group">
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/services" className="text-gray-700 hover:text-blue-600 transition-all duration-300 relative group">
              Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              // Account button with attractive dropdown when logged in
              <div className="relative account-dropdown">
                <button
                  onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 text-gray-800 font-semibold text-base px-4 py-2.5 rounded-xl transition-all duration-300 border border-blue-200 shadow-sm hover:shadow-md"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                    <User size={14} className="text-white" />
                  </div>
                  <span className="max-w-[100px] truncate">
                    {user?.name || 'Account'}
                  </span>
                  <ChevronDown size={16} className={`transition-all duration-300 ${accountDropdownOpen ? 'rotate-180 text-blue-600' : 'text-gray-500'}`} />
                </button>
                
                {/* Eye-catching Dropdown */}
                {accountDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl py-2 z-50 border border-gray-100 animate-fadeIn">
                    {/* Decorative header */}
                    <div className="absolute -top-2 right-6 w-4 h-4 bg-white transform rotate-45 border-t border-l border-gray-100"></div>
                    
                    {/* User Info Card */}
                    <div className="px-4 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 mx-2 rounded-xl mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-2 border-white/50">
                          <User size={24} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white truncate">{user?.name || 'User'}</p>
                          <p className="text-xs text-blue-100 truncate">{user?.email || 'user@example.com'}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Menu Items with Icons */}
                    <div className="px-2 py-2">
                      <Link
                        to="/dashboard"
                        className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-300 group"
                        onClick={() => setAccountDropdownOpen(false)}
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-100 group-hover:bg-blue-200 flex items-center justify-center transition-all duration-300">
                          <LayoutDashboard size={16} className="text-blue-600" />
                        </div>
                        <span className="flex-1 font-medium">Dashboard</span>
                        <span className="text-xs text-gray-400 group-hover:text-blue-600">↗</span>
                      </Link>
                      
                      <Link
                        to="/ConstructionQuote"
                        className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-300 group"
                        onClick={() => setAccountDropdownOpen(false)}
                      >
                        <div className="w-8 h-8 rounded-lg bg-indigo-100 group-hover:bg-indigo-200 flex items-center justify-center transition-all duration-300">
                          <Settings size={16} className="text-indigo-600" />
                        </div>
                        <span className="flex-1 font-medium">Construction Quote</span>
                        <span className="text-xs text-gray-400 group-hover:text-indigo-600">↗</span>x 
                      </Link>
                      
                      {/* Register New Account - Highlighted */}
                      <Link
                        to="/register"
                        className="flex items-center space-x-3 px-4 py-3 text-sm text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-300 group mt-1 border border-blue-100 bg-blue-50/50"
                        onClick={() => setAccountDropdownOpen(false)}
                      >
                        <div className="w-8 h-8 rounded-lg bg-green-100 group-hover:bg-green-200 flex items-center justify-center transition-all duration-300">
                          <UserPlus size={16} className="text-green-600" />
                        </div>
                        <span className="flex-1 font-semibold">Register Account</span>
                        <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">New</span>
                      </Link>
                      
                      {/* Divider */}
                      <div className="my-2 border-t border-gray-100"></div>
                      
                      {/* Logout Button */}
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300 w-full group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-red-100 group-hover:bg-red-200 flex items-center justify-center transition-all duration-300">
                          <LogOut size={16} className="text-red-600" />
                        </div>
                        <span className="flex-1 font-medium text-left">Logout</span>
                        <span className="text-xs text-gray-400 group-hover:text-red-600">→</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // Login button when not logged in
              <Link to="/login">
                <button className="relative overflow-hidden group px-6 py-2.5 rounded-xl text-gray-700 font-semibold text-base transition-all duration-300 hover:text-blue-600">
                  <span className="relative z-10">Login</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </button>
              </Link>
            )}
            
            {/* Contact Us button - Enhanced */}
            <Link to="/contact">
              <button className="relative overflow-hidden group bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-base font-semibold px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105">
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Contact us</span>
                  <Mail size={16} className="group-hover:rotate-12 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-800 z-50 p-2 hover:bg-gray-100 rounded-lg transition-all duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation - Enhanced */}
        {menuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg shadow-2xl border-t border-gray-100 animate-slideDown">
            <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
              <Link to="/" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-xl transition-all duration-300" onClick={() => setMenuOpen(false)}>
                <span className="text-base font-medium">Home</span>
              </Link>
              <Link to="/about" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-xl transition-all duration-300" onClick={() => setMenuOpen(false)}>
                <span className="text-base font-medium">About Us</span>
              </Link>
              <Link to="/services" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-xl transition-all duration-300" onClick={() => setMenuOpen(false)}>
                <span className="text-base font-medium">Services</span>
              </Link>
              
              {isLoggedIn ? (
                // Mobile view when logged in - Enhanced
                <>
                  <div className="border-t border-gray-100 my-2"></div>
                  
                  {/* User Info Card for Mobile */}
                  <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                        <User size={18} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{user?.name || 'User'}</p>
                        <p className="text-xs text-gray-600">{user?.email || ''}</p>
                      </div>
                    </div>
                  </div>
                  
                  <Link to="/dashboard" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-xl transition-all duration-300" onClick={() => setMenuOpen(false)}>
                    <LayoutDashboard size={18} className="text-blue-600" />
                    <span className="flex-1 font-medium">Dashboard</span>
                  </Link>
                  
                  <Link to="/profile" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-xl transition-all duration-300" onClick={() => setMenuOpen(false)}>
                    <Settings size={18} className="text-indigo-600" />
                    <span className="flex-1 font-medium">Profile Settings</span>
                  </Link>
                  
                  {/* Register button in mobile menu - Highlighted */}
                  <Link to="/register" className="flex items-center space-x-3 px-4 py-3 text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300 border border-blue-100 bg-blue-50/50 mt-1" onClick={() => setMenuOpen(false)}>
                    <UserPlus size={18} className="text-green-600" />
                    <span className="flex-1 font-semibold">Register New Account</span>
                    <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">New</span>
                  </Link>
                  
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300 w-full mt-2"
                  >
                    <LogOut size={18} className="text-red-600" />
                    <span className="flex-1 font-medium text-left">Logout</span>
                  </button>
                </>
              ) : (
                // Mobile view when not logged in
                <>
                  <div className="border-t border-gray-100 my-2"></div>
                  <Link to="/login" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-xl transition-all duration-300" onClick={() => setMenuOpen(false)}>
                    <span className="text-base font-medium">Login</span>
                  </Link>
                  <Link to="/register" className="flex items-center space-x-3 px-4 py-3 text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300" onClick={() => setMenuOpen(false)}>
                    <span className="text-base font-medium">Register</span>
                  </Link>
                </>
              )}
              
              <div className="border-t border-gray-100 my-2"></div>
              
              {/* Contact Info Section */}
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-gray-500 mb-2">CONTACT US</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Phone size={14} className="text-blue-600" />
                    <span>+1 234 567 890</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Mail size={14} className="text-blue-600" />
                    <span>support@zuhouz.com</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin size={14} className="text-blue-600" />
                    <span>123 Business St, City</span>
                  </div>
                </div>
              </div>
              
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="mt-2">
                <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold px-4 py-3 rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Add these animations to your global CSS or in a style tag */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}