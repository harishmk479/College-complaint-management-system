import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Shield, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function ComplaintForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Infrastructure',
    encrypted: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, submitComplaint } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const categories = [
    'Infrastructure',
    'Academic',
    'Health & Safety',
    'Harassment',
    'Discrimination',
    'Facilities',
    'Food Services',
    'Transportation',
    'Library',
    'Other'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    submitComplaint({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      encrypted: formData.encrypted
    });

    setIsSubmitting(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
      <Navbar />
      
      <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6">
            <div className="flex items-center space-x-3">
              <FileText className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">Submit New Complaint</h1>
                <p className="text-blue-100">Help us improve our college experience</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Complaint Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Brief title describing your complaint"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detailed Description *
              </label>
              <textarea
                required
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Provide a detailed description of your complaint, including when it occurred, who was involved, and what you would like to see resolved."
              />
            </div>

            {/* Encryption Option for Students */}
            {user.role === 'student' && (
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-red-600 mt-0.5" />
                  <div className="flex-1">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.encrypted}
                        onChange={(e) => setFormData({...formData, encrypted: e.target.checked})}
                        className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                      />
                      <span className="text-sm font-medium text-red-800">
                        Mark as confidential (Encrypted)
                      </span>
                    </label>
                    <p className="text-sm text-red-700 mt-1">
                      Confidential complaints are encrypted and can only be viewed by administrators with the proper passkey. 
                      Use this for sensitive matters like harassment or discrimination.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Guidelines */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-medium text-blue-900 mb-2">Guidelines for Submitting Complaints</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Be specific and provide as much detail as possible</li>
                <li>• Include dates, times, and locations if relevant</li>
                <li>• Maintain a respectful and professional tone</li>
                <li>• Avoid using offensive language or making personal attacks</li>
                <li>• Include any supporting evidence or witness information if available</li>
              </ul>
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-end space-x-4 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Complaint</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}