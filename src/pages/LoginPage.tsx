import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, ArrowRight, Activity, ShieldAlert, Cpu } from 'lucide-react';
import { CyberBackground } from '../components/common/CyberBackground';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { success, error, warning } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      warning('Please provide both email and password.');
      return;
    }

    try {
      setLoading(true);
      await login(email.trim(), password);
      success('Authentication successful. Welcome to ZeroSpam SOC.');
      navigate(from, { replace: true });
    } catch (err: any) {
      error(err.message || 'Login failed. Please check your credentials.');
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
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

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
                  Forensic Threat Intelligence & Automated Phishing Triage
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Real-time heuristic evaluation, brand impersonation similarity indexing, and neural intent analysis.
                </p>
              </div>

              {/* Feature highlight badges */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <span>Instant Multi-Layer Risk Scoring</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <span>Deep Levenshtein Brand Mimicry Engine</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <div className="p-1.5 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30">
                    <ShieldAlert className="w-3.5 h-3.5" />
                  </div>
                  <span>Automated PDF Forensic Incident Reporting</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-8 mt-8 border-t border-slate-800 flex items-center justify-between text-2xs text-slate-400 font-mono">
              <span>ACTIVE STATUS</span>
              <span className="text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                SOC ONLINE
              </span>
            </div>
          </div>

          {/* Right Login Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center bg-[#0C1424]">
            <div className="max-w-md w-full mx-auto">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-100 tracking-tight">
                  Sign in to your account
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Access your security analyst console and threat indicators.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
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
                      placeholder="analyst@zerospam.sec"
                      required
                      className="cyber-input pl-10 text-xs"
                      autoFocus
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-300">
                      Password
                    </label>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      required
                      className="cyber-input pl-10 pr-10 text-xs font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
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
                        <span>Authenticating...</span>
                      </div>
                    ) : (
                      <>
                        <span>Sign In</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-400">
                  Don't have an analyst account yet?{' '}
                  <Link
                    to="/register"
                    className="font-semibold text-blue-400 hover:text-blue-300 transition-colors ml-1"
                  >
                    Register new account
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

export default LoginPage;
