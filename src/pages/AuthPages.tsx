import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AIRPORTS } from '../data/seedData';
import { useAerova } from '../context/AerovaContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { loginDemo } = useAerova();
  const [email, setEmail] = useState('demo@aerova.travel');
  const [password, setPassword] = useState('••••••••');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setError('Enter a valid email address and password.');
      return;
    }
    setError('');
    const isAdminEmail = email.toLowerCase().startsWith('admin@');
    loginDemo(email, isAdminEmail ? 'admin' : 'traveler');
    navigate(isAdminEmail ? '/admin' : '/profile');
  };

  return (
    <div className="pt-28 pb-24 max-w-md mx-auto px-5">
      <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-8 space-y-6">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
            Demo Authentication
          </p>
          <h1 className="font-display text-4xl font-medium">Sign in to AEROVA</h1>
          <p className="text-xs text-[#142E4C]/65 dark:text-white/60 mt-2">
            Sessions are stored locally in your browser for demonstration. No external credentials are required.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block mb-1 text-[#142E4C]/75 dark:text-white/75">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
            />
          </div>
          <div>
            <label className="block mb-1 text-[#142E4C]/75 dark:text-white/75">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm"
            />
          </div>
          {error && <p className="text-rose-500">{error}</p>}
          <button type="submit" className="w-full py-3 rounded-lg bg-[#D8B779] text-[#071426] font-semibold hover:bg-[#e3c68d] transition-colors">
            Sign In
          </button>
        </form>

        <div className="pt-4 border-t border-[#142E4C]/10 dark:border-white/10 space-y-2">
          <p className="text-[11px] text-[#142E4C]/55 dark:text-white/50">Quick demo access:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                loginDemo('demo@aerova.travel', 'traveler');
                navigate('/profile');
              }}
              className="py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 hover:border-[#51C9E8]"
            >
              Demo Traveler
            </button>
            <button
              type="button"
              onClick={() => {
                loginDemo('admin@aerova.travel', 'admin');
                navigate('/admin');
              }}
              className="py-2 rounded-lg border border-[#142E4C]/15 dark:border-white/15 hover:border-[#D8B779]"
            >
              Demo Admin
            </button>
          </div>
        </div>

        <p className="text-xs text-center text-[#142E4C]/65 dark:text-white/60">
          New to AEROVA?{' '}
          <Link to="/register" className="text-[#0E7C9B] dark:text-[#51C9E8] hover:underline font-medium">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const { registerDemo } = useAerova();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [homeAirport, setHomeAirport] = useState('JFK');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || password.length < 6) {
      setError('Enter your full name, valid email, and a password of at least 6 characters.');
      return;
    }
    setError('');
    registerDemo(name, email, homeAirport);
    navigate('/profile');
  };

  return (
    <div className="pt-28 pb-24 max-w-md mx-auto px-5">
      <div className="rounded-xl border border-[#142E4C]/12 dark:border-white/12 bg-white dark:bg-[#0D2038] p-8 space-y-6">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6A26] dark:text-[#D8B779] mb-2">
            Demo Membership
          </p>
          <h1 className="font-display text-4xl font-medium">Create your account</h1>
          <p className="text-xs text-[#142E4C]/65 dark:text-white/60 mt-2">
            Creates a local demo profile to organize itineraries, saved destinations, and draft requests.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block mb-1 text-[#142E4C]/75 dark:text-white/75">Full name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
          </div>
          <div>
            <label className="block mb-1 text-[#142E4C]/75 dark:text-white/75">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
          </div>
          <div>
            <label className="block mb-1 text-[#142E4C]/75 dark:text-white/75">Home airport</label>
            <select value={homeAirport} onChange={(e) => setHomeAirport(e.target.value)} className="w-full h-11 px-3 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426]">
              {AIRPORTS.map((a) => (
                <option key={a.code} value={a.code}>{a.code} — {a.city}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-1 text-[#142E4C]/75 dark:text-white/75">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 6 characters" className="w-full h-11 px-3.5 rounded-lg border border-[#142E4C]/15 dark:border-white/15 bg-[#F6F8FB] dark:bg-[#071426] text-sm" />
          </div>
          {error && <p className="text-rose-500">{error}</p>}
          <button type="submit" className="w-full py-3 rounded-lg bg-[#D8B779] text-[#071426] font-semibold hover:bg-[#e3c68d] transition-colors">
            Create Demo Account
          </button>
        </form>

        <p className="text-xs text-center text-[#142E4C]/65 dark:text-white/60">
          Already registered?{' '}
          <Link to="/login" className="text-[#0E7C9B] dark:text-[#51C9E8] hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
