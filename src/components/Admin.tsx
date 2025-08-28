import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Shield, Search, MoreVertical, Ban, Trash2, User, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { User as UserType } from '../types/auth';
import { api } from '../utils/api';

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/profile');
      return;
    }

    fetchUsers();
  }, [user, navigate]);

  const fetchUsers = async () => {
    try {
      const userData = await api.getAllUsers();
      setUsers(userData);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSuspendUser = async (userId: string, currentStatus: 'active' | 'suspended') => {
    setActionLoading(userId);
    try {
      const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
      await api.updateUserStatus(userId, newStatus);
      setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u));
      setActiveDropdown(null);
    } catch (error) {
      console.error('Failed to update user status:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }

    setActionLoading(userId);
    try {
      await api.deleteUser(userId);
      setUsers(users.filter(u => u.id !== userId));
      setActiveDropdown(null);
    } catch (error) {
      console.error('Failed to delete user:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredUsers = users.filter(u =>
    u.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeUsers = users.filter(u => u.status === 'active').length;
  const suspendedUsers = users.filter(u => u.status === 'suspended').length;
  const adminUsers = users.filter(u => u.role === 'admin').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brown-50 to-brown-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-brown-600" />
          <p className="text-brown-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brown-50 to-brown-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-brown-600 to-brown-700 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Shield className="w-8 h-8 text-brown-200" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                  <p className="text-brown-200">User Management System</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/profile')}
                className="bg-brown-800 hover:bg-brown-900 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Profile
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">Total Users</p>
                    <p className="text-2xl font-bold">{users.length}</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-200" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm">Active Users</p>
                    <p className="text-2xl font-bold">{activeUsers}</p>
                  </div>
                  <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold">✓</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-red-100 text-sm">Suspended</p>
                    <p className="text-2xl font-bold">{suspendedUsers}</p>
                  </div>
                  <Ban className="w-8 h-8 text-red-200" />
                </div>
              </div>

              <div className="bg-gradient-to-r from-brown-500 to-brown-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-brown-100 text-sm">Administrators</p>
                    <p className="text-2xl font-bold">{adminUsers}</p>
                  </div>
                  <Shield className="w-8 h-8 text-brown-200" />
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-brown-200 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="px-8 py-6 border-b border-brown-100">
            <h2 className="text-xl font-semibold text-brown-900">User Management</h2>
            <p className="text-brown-600">Manage user accounts and permissions</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-brown-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-brown-700">User</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-brown-700">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-brown-700">Role</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-brown-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-brown-700">Joined</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-brown-700">Last Login</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-brown-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brown-100">
                {filteredUsers.map((userItem) => (
                  <tr key={userItem.id} className="hover:bg-brown-25 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-brown-200">
                          {userItem.profilePicture ? (
                            <img
                              src={userItem.profilePicture}
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <User className="w-5 h-5 text-brown-400" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-brown-900">
                            {userItem.firstName} {userItem.lastName}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-brown-600">{userItem.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                        userItem.role === 'admin' 
                          ? 'bg-brown-100 text-brown-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {userItem.role === 'admin' && <Shield className="w-3 h-3" />}
                        {userItem.role === 'admin' ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        userItem.status === 'active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {userItem.status === 'active' ? '✓ Active' : '⚠ Suspended'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-brown-600 text-sm">
                      {new Date(userItem.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-brown-600 text-sm">
                      {userItem.lastLogin 
                        ? new Date(userItem.lastLogin).toLocaleDateString()
                        : 'Never'
                      }
                    </td>
                    <td className="px-6 py-4 text-center">
                      {userItem.id === user?.id ? (
                        <span className="text-brown-400 text-sm">Current User</span>
                      ) : (
                        <div className="relative">
                          <button
                            onClick={() => setActiveDropdown(activeDropdown === userItem.id ? null : userItem.id)}
                            disabled={actionLoading === userItem.id}
                            className="p-2 hover:bg-brown-100 rounded-lg transition-colors"
                          >
                            {actionLoading === userItem.id ? (
                              <Loader2 className="w-4 h-4 animate-spin text-brown-400" />
                            ) : (
                              <MoreVertical className="w-4 h-4 text-brown-400" />
                            )}
                          </button>

                          {activeDropdown === userItem.id && (
                            <div className="absolute right-0 top-10 bg-white rounded-lg shadow-lg border border-brown-200 py-2 z-10 min-w-36">
                              <button
                                onClick={() => handleSuspendUser(userItem.id, userItem.status)}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-brown-50 transition-colors flex items-center gap-2"
                              >
                                <Ban className="w-4 h-4" />
                                {userItem.status === 'active' ? 'Suspend' : 'Activate'}
                              </button>
                              <button
                                onClick={() => handleDeleteUser(userItem.id)}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 text-red-600 transition-colors flex items-center gap-2"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-brown-300 mx-auto mb-4" />
                <p className="text-brown-500">No users found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}