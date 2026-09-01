import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Role } from '../types/auth';
import { ShieldCheck, Mail, Lock, User, Eye, EyeOff, ArrowRight, Shield } from 'lucide-react';
import { CyberBackground } from '../components/common/CyberBackground';

export const RegisterPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<Role>('ANALYST');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const { success, error, warning } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      warning('Please fill out all required fields.');
      return;
    }
    if (password.length < 6) {
      warning('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      warning('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      await register(fullName.trim(), email.trim(), password, role);
      success('Account registered successfully. Welcome to ZeroSpam SOC.');
      navigate('/', { replace: true });
    } catch (err: any) {
      error(err.message || 'Registration failed. Email might already be registered.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-grid-pattern relative">
      <CyberBackground />
      <div className="sm:mx-auto sm:w-full sm:max-w-4xl px-4 relative z-10">
        <div className="glass-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 border-slate-800 shadow-2xl">
          {/* Left Hero / Brand Showcase Panel */}
          <div className="lg:col-span-5 bg-[#08101E] p-8 text-white flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-800">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-lg font-extrabold tracking-wide text-white">
                    ZERO<span className="text-blue-400">SPAM</span>
                  </h1>
                  <p className="text-2xs text-slate-400 font-mono tracking-wider uppercase">
                    Enterprise SOC Defense
                  </p>
                </div>
              </div>

              <div className="space-y-4 my-8">
                <h2 className="text-xl font-bold tracking-tight text-white leading-tight">
                  Join Your Security Operations Team
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Create an authenticated analyst profile to perform heuristic scans, generate signed incident forensics, and manage enterprise phishing intelligence.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span>Role-Based Access Control (RBAC)</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Encrypted BCrypt Credentials & JWT Session</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <Shield className="w-4 h-4 text-purple-400" />
                  <span>Audit-Compliant Incident Triage</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-8 mt-8 border-t border-slate-800 flex items-center justify-between text-2xs text-slate-400 font-mono">
              <span>SECURITY PROTOCOL</span>
              <span className="text-emerald-400">AES-256 / SHA-256</span>
            </div>
          </div>

          {/* Right Register Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center bg-[#0C1424]">
            <div className="max-w-md w-full mx-auto">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-100 tracking-tight">
                  Create Analyst Account
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Enter your details to register in the SOC security database.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alex Morgan"
                      required
                      className="cyber-input pl-10 text-xs"
                      autoFocus
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Corporate Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex.morgan@company.com"
                      required
                      className="cyber-input pl-10 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="cyber-input pl-10 pr-9 text-xs font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="cyber-input pl-10 text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Operational SOC Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as Role)}
                    className="cyber-input text-xs font-medium cursor-pointer"
                  >
                    <option value="ANALYST">Security Analyst (Triage & Scan)</option>
                    <option value="ADMIN">SOC Lead / Administrator (Full Access & Rule Config)</option>
                    <option value="USER">Standard User (Scan & View Only)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="cyber-button-primary w-full py-2.5 text-xs font-semibold"
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                        <span>Registering in Database...</span>
                      </div>
                    ) : (
                      <>
                        <span>Create Account</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-400">
                  Already registered?{' '}
                  <Link
                    to="/login"
                    className="font-semibold text-blue-400 hover:text-blue-300 transition-colors ml-1"
                  >
                    Sign in here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
