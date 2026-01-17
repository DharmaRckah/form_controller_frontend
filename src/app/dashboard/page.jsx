'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

import api from '../../lib/api';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('accessToken');

        if (!token) {
          router.push('/login');
          return;
        }

        const res = await api.get('/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setUser(res.data.user);
      } catch (err) {
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('accessToken');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const logout = async () => {
    await api.post('/auth/logout');
    localStorage.removeItem('accessToken');
    toast.success('Logged out successfully');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <button
            onClick={logout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>

        <h2 className="text-lg font-semibold mb-2">Profile</h2>

        <div className="bg-gray-50 p-4 rounded text-sm">
          <p>
            <span className="font-medium">User ID:</span> {user.userId}
          </p>
          <p>
            <span className="font-medium">Token Issued At:</span>{' '}
            {new Date(user.iat * 1000).toLocaleString()}
          </p>
          <p>
            <span className="font-medium">Token Expires At:</span>{' '}
            {new Date(user.exp * 1000).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
