import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, User, Users, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student'
  });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(formData.email, formData.password, formData.role);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email, password, or role selection. Please check your credentials and try again.');
    }
  };

  const roleOptions = [
    { value: 'student', label: 'Student', icon: User, color: 'bg-blue-500' },
    { value: 'staff', label: 'Staff', icon: Users, color: 'bg-teal-500' },
    { value: 'admin', label: 'Admin', icon: Settings, color: 'bg-purple-500' }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="h-10 w-10 text-blue-600" />
            <span className="font-bold text-2xl text-gray-900">CollegeConnect</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Please sign in to your account</p>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Select your role:</h3>
          <div className="grid grid-cols-3 gap-3">
            {roleOptions.map(({ value, label, icon: Icon, color }) => (
              <button
                key={value}
                onClick={() => setFormData({...formData, role: value})}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  formData.role === value
                    ? `border-blue-500 bg-blue-50 ${color.replace('bg-', 'text-')}`
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className="h-6 w-6 mx-auto mb-2" />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
              />
            </div>
            
            {error && (
              <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                {error}
              </div>
            )}
            
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Sign In
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <Link to="/" className="text-blue-600 hover:text-blue-800 text-sm">
              Don't have an account? Register here
            </Link>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Demo Credentials:</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Student:</strong> student@college.edu / student123</p>
              <p><strong>Staff:</strong> staff@college.edu / staff123</p>
              <p><strong>Admin:</strong> admin@college.edu / admin123</p>
              <div className="mt-2 pt-2 border-t border-gray-200">
                <p className="text-xs text-gray-500">Or use test accounts:</p>
                <p><strong>Student:</strong> test@student.com / test123</p>
                <p><strong>Staff:</strong> test@staff.com / test123</p>
                <p><strong>Admin:</strong> test@admin.com / test123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}