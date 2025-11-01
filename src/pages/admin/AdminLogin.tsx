import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { pb } from '../../lib/pocketbase';

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); setLoading(true);
    try {
      await pb.collection('users').authWithPassword(email, password);
      navigate('/admin');
    } catch (err: any) {
      setError(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const signUp = async () => {
    setError(null); setLoading(true);
    try {
      await pb.collection('users').create({ email, password, passwordConfirm: password, role: 'admin' });
      await pb.collection('users').requestVerification(email);
      alert('Verification email sent. After verifying, sign in.');
    } catch (err: any) {
      setError(err?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6">Admin Login</h1>
        <form onSubmit={signIn} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                   className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                   className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600" required />
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <button disabled={loading} type="submit" className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <div className="mt-4 text-sm text-gray-600">
          Don’t have an admin account? <button onClick={signUp} className="text-green-600 underline">Sign up</button>
        </div>
        <div className="mt-4 text-sm"><Link className="text-gray-600" to="/">← Back to site</Link></div>
      </div>
    </div>
  );
};

export default AdminLogin;
