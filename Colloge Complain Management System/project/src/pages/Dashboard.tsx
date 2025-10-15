import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, BarChart3, Users, Shield, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const { user, complaints } = useAuth();
  
  if (!user) return null;

  const userComplaints = complaints.filter(c => c.userId === user.id);
  const pendingComplaints = complaints.filter(c => c.status === 'pending');
  const recentComplaints = complaints.slice(-3);

  const getDashboardContent = () => {
    switch (user.role) {
      case 'student':
        return {
          title: 'Student Dashboard',
          subtitle: 'Submit and track your complaints',
          cards: [
            {
              title: 'My Complaints',
              value: userComplaints.length,
              icon: FileText,
              color: 'bg-blue-500',
              link: '/status'
            },
            {
              title: 'Pending',
              value: userComplaints.filter(c => c.status === 'pending').length,
              icon: Clock,
              color: 'bg-yellow-500',
              link: '/status'
            },
            {
              title: 'Resolved',
              value: userComplaints.filter(c => c.status === 'resolved').length,
              icon: Shield,
              color: 'bg-green-500',
              link: '/status'
            }
          ],
          quickActions: [
            { title: 'Submit New Complaint', icon: FileText, link: '/complaint', color: 'bg-blue-600' },
            { title: 'Check Status', icon: BarChart3, link: '/status', color: 'bg-teal-600' }
          ]
        };

      case 'staff':
        return {
          title: 'Staff Dashboard',
          subtitle: 'Manage and track complaints',
          cards: [
            {
              title: 'My Complaints',
              value: userComplaints.length,
              icon: FileText,
              color: 'bg-teal-500',
              link: '/status'
            },
            {
              title: 'All Complaints',
              value: complaints.length,
              icon: Users,
              color: 'bg-purple-500',
              link: '/status'
            },
            {
              title: 'Pending Review',
              value: pendingComplaints.length,
              icon: AlertCircle,
              color: 'bg-orange-500',
              link: '/status'
            }
          ],
          quickActions: [
            { title: 'Submit Complaint', icon: FileText, link: '/complaint', color: 'bg-teal-600' },
            { title: 'View All Status', icon: BarChart3, link: '/status', color: 'bg-purple-600' }
          ]
        };

      case 'admin':
        return {
          title: 'Admin Dashboard',
          subtitle: 'Comprehensive complaint management',
          cards: [
            {
              title: 'Total Complaints',
              value: complaints.length,
              icon: FileText,
              color: 'bg-purple-500',
              link: '/admin'
            },
            {
              title: 'Pending Review',
              value: pendingComplaints.length,
              icon: Clock,
              color: 'bg-orange-500',
              link: '/admin'
            },
            {
              title: 'Encrypted Complaints',
              value: complaints.filter(c => c.encrypted).length,
              icon: Shield,
              color: 'bg-red-500',
              link: '/admin'
            }
          ],
          quickActions: [
            { title: 'Admin Panel', icon: Shield, link: '/admin', color: 'bg-purple-600' },
            { title: 'All Complaints', icon: Users, link: '/status', color: 'bg-indigo-600' }
          ]
        };

      default:
        return null;
    }
  };

  const dashboardContent = getDashboardContent();
  if (!dashboardContent) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{dashboardContent.title}</h1>
          <p className="text-gray-600 mt-2">{dashboardContent.subtitle}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {dashboardContent.cards.map((card, index) => (
            <Link key={index} to={card.link} className="block">
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg ${card.color}`}>
                    <card.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{card.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dashboardContent.quickActions.map((action, index) => (
              <Link key={index} to={action.link}>
                <div className={`${action.color} rounded-xl p-6 text-white hover:opacity-90 transition-opacity duration-200`}>
                  <action.icon className="h-8 w-8 mb-3" />
                  <h3 className="font-semibold">{action.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Complaints</h2>
          {recentComplaints.length > 0 ? (
            <div className="space-y-4">
              {recentComplaints.map((complaint) => (
                <div key={complaint.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{complaint.title}</h4>
                    <p className="text-sm text-gray-600">{complaint.category}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    {complaint.encrypted && <Shield className="h-4 w-4 text-red-500" />}
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      complaint.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      complaint.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                      complaint.status === 'resolved' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {complaint.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No recent complaints</p>
          )}
        </div>
      </main>
    </div>
  );
}