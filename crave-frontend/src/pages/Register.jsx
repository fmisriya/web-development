import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password) {
      setError('Please fill all fields');
      return;
    }

    try {
      const res = await API.post('/auth/register', { name, email, password });
      const { token, user } = res.data;
      localStorage.setItem('crave_token', token);
      localStorage.setItem('crave_user', JSON.stringify(user));
      setSuccess('Account created — redirecting...');
      setTimeout(() => navigate('/'), 700);
    } catch (err) {
      setError(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow">
        <h2 className="text-2xl font-semibold mb-4">Create account</h2>
        {error && <div className="text-red-700 bg-red-100 p-2 rounded mb-4">{error}</div>}
        {success && <div className="text-green-700 bg-green-100 p-2 rounded mb-4">{success}</div>}

        <form onSubmit={handleRegister} className="space-y-4">
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="w-full p-3 rounded-lg border" />
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-3 rounded-lg border" />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-3 rounded-lg border" />
          <button className="w-full py-3 rounded-full bg-primary text-white font-semibold">Create account</button>
        </form>
      </div>
    </div>
  );
}
