import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Eye, EyeOff, AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function AdminPanel() {
  const { user, complaints, updateComplaintStatus } = useAuth();
  const [passkey, setPasskey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPasskey, setShowPasskey] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (!user || user.role !== 'admin') {
    navigate('/dashboard');
    return null;
  }

  const ADMIN_PASSKEY = 'ADMIN2025'; // In a real app, this would be more secure

  const handlePasskeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passkey === ADMIN_PASSKEY) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid passkey. Please try again.');
    }
  };

  const handleStatusUpdate = (complaintId: string, newStatus: string) => {
    updateComplaintStatus(complaintId, newStatus as any);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'in-progress':
        return <AlertCircle className="h-4 w-4 text-blue-500" />;
      case 'resolved':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'closed':
        return <XCircle className="h-4 w-4 text-gray-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const encryptedComplaints = complaints.filter(c => c.encrypted);
  const allComplaints = complaints;

  // Passkey Authentication Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
        <Navbar />
        
        <main className="max-w-md mx-auto py-16 px-4">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-red-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Security</h1>
              <p className="text-gray-600">Enter the admin passkey to access encrypted complaints</p>
            </div>

            <form onSubmit={handlePasskeySubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Passkey
                </label>
                <div className="relative">
                  <input
                    type={showPasskey ? 'text' : 'password'}
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 pr-12"
                    placeholder="Enter admin passkey"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasskey(!showPasskey)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPasskey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                Authenticate
              </button>
            </form>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Demo Passkey:</strong> ADMIN2025
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-600 mt-2">Manage all complaints with administrative privileges</p>
          </div>
          <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full">
            <Shield className="h-4 w-4" />
            <span className="text-sm font-medium">Authenticated</span>
          </div>
        </div>

        {/* Statistics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 shadow">
            <div className="flex items-center">
              <div className="bg-purple-100 p-2 rounded-lg">
                <AlertCircle className="h-5 w-5 text-purple-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-xl font-bold text-gray-900">{allComplaints.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <div className="bg-red-100 p-2 rounded-lg inline-block mb-2">
              <Shield className="h-5 w-5 text-red-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">Encrypted</p>
            <p className="text-xl font-bold text-gray-900">{encryptedComplaints.length}</p>
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <div className="bg-yellow-100 p-2 rounded-lg inline-block mb-2">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">Pending</p>
            <p className="text-xl font-bold text-gray-900">
              {allComplaints.filter(c => c.status === 'pending').length}
            </p>
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <div className="bg-blue-100 p-2 rounded-lg inline-block mb-2">
              <AlertCircle className="h-5 w-5 text-blue-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">In Progress</p>
            <p className="text-xl font-bold text-gray-900">
              {allComplaints.filter(c => c.status === 'in-progress').length}
            </p>
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <div className="bg-green-100 p-2 rounded-lg inline-block mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">Resolved</p>
            <p className="text-xl font-bold text-gray-900">
              {allComplaints.filter(c => c.status === 'resolved').length}
            </p>
          </div>
        </div>

        {/* All Complaints Management */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">All Complaints Management</h2>
            <p className="text-gray-600 mt-1">View and manage all complaints including encrypted ones</p>
          </div>

          {allComplaints.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {allComplaints.map((complaint) => (
                <div key={complaint.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {complaint.title}
                        </h3>
                        {complaint.encrypted && (
                          <Shield className="h-5 w-5 text-red-500" title="Encrypted Complaint" />
                        )}
                      </div>

                      <p className="text-gray-600 mb-3">{complaint.description}</p>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                        <span>ID: {complaint.id}</span>
                        <span>User: {complaint.userId}</span>
                        <span>Category: {complaint.category}</span>
                        <span>Created: {formatDate(complaint.createdAt)}</span>
                        <span>Updated: {formatDate(complaint.updatedAt)}</span>
                      </div>

                      {/* Status Update Controls */}
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-700">Update Status:</span>
                        <select
                          value={complaint.status}
                          onChange={(e) => handleStatusUpdate(complaint.id, e.target.value)}
                          className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    </div>

                    <div className="ml-4 flex items-center space-x-2">
                      {getStatusIcon(complaint.status)}
                      <span className={`px-3 py-1 text-sm rounded-full font-medium ${
                        complaint.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        complaint.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                        complaint.status === 'resolved' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No complaints found</h3>
              <p className="text-gray-600">No complaints have been submitted yet.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}