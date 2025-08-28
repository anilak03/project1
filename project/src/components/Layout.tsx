import React, { ReactNode } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { LogOut, User, Settings, Users } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-brown-50">
      <nav className="bg-brown-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/dashboard" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-brown-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">$</span>
                </div>
                <span className="text-white font-semibold text-lg">Budget Tracker</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/profile"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/profile')
                    ? 'bg-brown-700 text-white'
                    : 'text-brown-200 hover:text-white hover:bg-brown-700'
                }`}
              >
                <User className="w-4 h-4 inline mr-1" />
                Profile
              </Link>
              
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/admin')
                      ? 'bg-brown-700 text-white'
                      : 'text-brown-200 hover:text-white hover:bg-brown-700'
                  }`}
                >
                  <Users className="w-4 h-4 inline mr-1" />
                  Admin
                </Link>
              )}
              
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-white text-sm font-medium">
                    {user?.firstName} {user?.lastName}
                  </div>
                  <div className="text-brown-300 text-xs">{user?.email}</div>
                </div>
                
                {user?.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                    </span>
                  </div>
                )}
                
                <button
                  onClick={handleLogout}
                  className="p-2 text-brown-200 hover:text-white hover:bg-brown-700 rounded-md transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-7xl mx-auto py-8 px-4">
        {children}
      </main>
    </div>
  );
}