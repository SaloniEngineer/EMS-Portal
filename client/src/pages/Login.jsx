import React, { useState, useContext } from 'react';
import { MyContext } from '../MyContext.jsx';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useContext(MyContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 m-0 p-0 w-full">
      <div className="bg-white p-10 rounded-lg shadow-md w-full max-w-sm border border-slate-200 text-left">
        <h2 className="text-2xl font-bold text-center mb-6 text-slate-800">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-slate-700 mb-1">Email:</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-slate-500 text-black bg-white"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-1">Password:</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-slate-500 text-black bg-white"
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold p-2 rounded transition-colors duration-200">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;