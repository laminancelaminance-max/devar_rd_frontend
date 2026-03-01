import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../Component/Navbar';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [fieldErrors, setFieldErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear field-specific error when user types
    if (fieldErrors[name]) {
      setFieldErrors({
        ...fieldErrors,
        [name]: ''
      });
    }

    // Calculate password strength
    if (name === 'password') {
      const strength = calculatePasswordStrength(value);
      setPasswordStrength(strength);
    }
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength += 1;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    return Math.min(strength, 4);
  };

  const getStrengthColor = () => {
    const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-blue-600'];
    return colors[passwordStrength];
  };

  const getStrengthText = () => {
    const texts = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    return texts[passwordStrength];
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    if (!formData.username.trim()) {
      errors.username = 'Username is required';
      isValid = false;
    } else if (formData.username.length < 3) {
      errors.username = 'Username must be at least 3 characters';
      isValid = false;
    } else if (formData.username.length > 30) {
      errors.username = 'Username cannot exceed 30 characters';
      isValid = false;
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      errors.username = 'Username can only contain letters, numbers and underscores';
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.password) {
      errors.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }

    setFieldErrors(errors);
    return isValid;
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  
  if (!validateForm()) {
    return;
  }

  setLoading(true);

  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      username: formData.username.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password
    });
    
    if (response.data.success) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    }
  } catch (err) {
    // This will show you the EXACT error message from backend
    console.log('🔍 ERROR DETAILS:', {
      status: err.response?.status,
      data: err.response?.data,
      message: err.response?.data?.message
    });
    
    // Show the error to user
    setError(err.response?.data?.message || 'Registration failed');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      {/* Main Content with padding for fixed navbar */}
      <div className="flex-1 flex items-center justify-center p-4 relative overflow-hidden pt-24">
        {/* Animated Background Lines */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl"></div>
          </div>
          
          <svg className="absolute top-0 left-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="blue" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Main Register Card */}
        <div className="relative w-full max-w-md">
          <div className="absolute -inset-1 bg-blue-600 rounded-2xl blur-xl opacity-30 animate-pulse"></div>
          
          <div className="relative bg-black border-2 border-blue-600/30 rounded-2xl shadow-[0_0_30px_rgba(0,0,255,0.3)] overflow-hidden">
            
            {/* Header */}
            <div className="relative bg-gradient-to-r from-blue-900 to-blue-800 p-8 text-center border-b-2 border-blue-600">
              <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
              <p className="text-blue-300">Join our community today</p>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-blue-400 rounded-full"></div>
            </div>

            <div className="p-8">
              {/* Error Message - Red */}
              {error && (
                <div className="mb-6 bg-red-500/10 border border-red-500 rounded-lg p-4 animate-shake">
                  <div className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    <p className="text-red-500 text-sm">{error}</p>
                  </div>
                </div>
              )}

              {/* Register Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Username Field */}
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 bg-black border-2 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-600 transition-colors ${
                      fieldErrors.username ? 'border-red-500' : 'border-blue-600/30'
                    }`}
                    placeholder="Choose a username"
                  />
                  {fieldErrors.username && (
                    <p className="mt-1 text-xs text-red-500">{fieldErrors.username}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 bg-black border-2 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-600 transition-colors ${
                      fieldErrors.email ? 'border-red-500' : 'border-blue-600/30'
                    }`}
                    placeholder="Enter your email"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 bg-black border-2 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-600 transition-colors ${
                      fieldErrors.password ? 'border-red-500' : 'border-blue-600/30'
                    }`}
                    placeholder="Choose a password"
                  />
                  
                  {/* Password Strength Indicator */}
                  {formData.password && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex space-x-1">
                          {[...Array(4)].map((_, i) => (
                            <div
                              key={i}
                              className={`h-1 w-6 rounded-full transition-all duration-300 ${
                                i < passwordStrength ? getStrengthColor() : 'bg-gray-700'
                              }`}
                            ></div>
                          ))}
                        </div>
                        <span className={`text-xs ${getStrengthColor().replace('bg-', 'text-')}`}>
                          {getStrengthText()}
                        </span>
                      </div>
                    </div>
                  )}
                  {fieldErrors.password && (
                    <p className="mt-1 text-xs text-red-500">{fieldErrors.password}</p>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 bg-black border-2 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-gray-600 transition-colors ${
                      fieldErrors.confirmPassword ? 'border-red-500' : 
                      formData.confirmPassword && formData.password === formData.confirmPassword
                        ? 'border-green-500'
                        : 'border-blue-600/30'
                    }`}
                    placeholder="Confirm your password"
                  />
                  {formData.confirmPassword && formData.password === formData.confirmPassword && (
                    <p className="mt-1 text-xs text-green-500">✓ Passwords match</p>
                  )}
                  {fieldErrors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-500">{fieldErrors.confirmPassword}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full relative group overflow-hidden rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating account...
                      </>
                    ) : 'Create Account'}
                  </span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                </button>
              </form>

              {/* Login Link */}
              <p className="mt-6 text-center text-gray-500">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
                  Sign in
                </Link>
              </p>

              {/* Server Status Indicator */}
              <div className="mt-4 text-center">
                <button
                  onClick={async () => {
                    try {
                      await axios.get('http://localhost:5000/api/health', { timeout: 3000 });
                      alert('✅ Server is running!');
                    } catch {
                      alert('❌ Cannot connect to server. Make sure backend is running on port 5000');
                    }
                  }}
                  className="text-xs text-gray-600 hover:text-blue-400 transition-colors"
                >
                  Check Server Status
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.6s ease-in-out;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}

export default Register;