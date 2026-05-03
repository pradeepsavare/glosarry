import React from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const DemoLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const loginAs = async (role) => {
    if (role === 'ADMIN') {
      const response = await authAPI.login({
        email: 'admin@glossary.local',
        password: 'Admin123!',
      });
      login(response.data.user, response.data.token || response.data.access_token);
    } else {
      try {
        const response = await authAPI.register({
          name: 'Demo Customer',
          email: 'user@example.com',
          password: 'password123',
        });
        login(response.data.user, response.data.token || response.data.access_token);
      } catch (error) {
        const response = await authAPI.login({
          email: 'user@example.com',
          password: 'password123',
        });
        login(response.data.user, response.data.token || response.data.access_token);
      }
    }

    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full p-8 bg-white rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Demo Accounts</h2>
        <p className="text-sm text-gray-600 mb-6">Quickly sign in as a demo Admin or Customer (dev-only).</p>

        <div className="space-y-4">
          <button
            onClick={() => loginAs('ADMIN')}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Sign in as Admin (admin@glossary.local)
          </button>

          <button
            onClick={() => loginAs('USER')}
            className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            Sign in as Customer (user@example.com)
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-6">Note: This uses the real backend auth endpoints.</p>
      </div>
    </div>
  );
};

export default DemoLogin;
