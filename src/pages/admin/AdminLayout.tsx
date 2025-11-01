import React, { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { pb } from '../../lib/pocketbase';

const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const e = pb.authStore.model?.email ?? null;
    setEmail(e);
    setLoading(false);
    const allowed = (import.meta.env.VITE_ADMIN_EMAILS as string | undefined)?.split(',').map(s => s.trim()).filter(Boolean) ?? [];
    if (!e || (allowed.length && !allowed.includes(e))) {
      navigate('/admin/login');
    }
  }, [navigate]);

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link to="/" className="font-bold text-green-600">MATHconnect</Link>
            <nav className="flex items-center space-x-4 text-sm">
              <Link to="/admin/uploads" className="hover:text-green-600">Uploads</Link>
              <Link to="/admin/questions" className="hover:text-green-600">Question Bank</Link>
              <Link to="/admin/tests" className="hover:text-green-600">Create Test</Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-gray-600">{email}</span>
            <button
              onClick={async () => { pb.authStore.clear(); navigate('/admin/login'); }}
              className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
