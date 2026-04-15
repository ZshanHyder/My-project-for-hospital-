import React, { useState } from 'react';
import { LogIn, FileText, ShieldCheck, HeartPulse, Search, User, Ticket, Mail, Lock, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthProps {
  onLogin: () => void;
  onEmailLogin: (email: string, pass: string) => void;
  onEmailSignup: (email: string, pass: string, name: string) => void;
  onPatientAccess: (id: string, password?: string) => void;
  onPatientRegister: (id: string, password: string) => void;
  onDemoLogin: () => void;
}

export function Auth({ onLogin, onEmailLogin, onEmailSignup, onPatientAccess, onPatientRegister, onDemoLogin }: AuthProps) {
  const [mode, setMode] = useState<'admin' | 'patient'>('admin');
  const [adminSubMode, setAdminSubMode] = useState<'login' | 'signup'>('login');
  const [patientSubMode, setPatientSubMode] = useState<'login' | 'register'>('login');
  const [ticketId, setTicketId] = useState('');
  const [patientPassword, setPatientPassword] = useState('');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handlePatientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticketId.trim()) {
      if (patientSubMode === 'login') {
        onPatientAccess(ticketId.trim(), patientPassword);
      } else {
        onPatientRegister(ticketId.trim(), patientPassword);
      }
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminSubMode === 'login') {
      onEmailLogin(email, password);
    } else {
      onEmailSignup(email, password, name);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 overflow-hidden relative">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden relative z-10"
      >
        <div className="bg-slate-900 p-10 text-center space-y-4">
          <div className="bg-emerald-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 rotate-3">
            <HeartPulse size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Alkhair Dental</h1>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">Dr. Asfar Hussain Portal</p>
        </div>

        <div className="p-8 space-y-8">
          {/* Mode Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setMode('admin')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'admin' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <ShieldCheck size={16} />
              Admin Login
            </button>
            <button 
              onClick={() => setMode('patient')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'patient' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <User size={16} />
              Patient Access
            </button>
          </div>

          <AnimatePresence mode="wait">
            {mode === 'admin' ? (
              <motion.div
                key="admin"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <form onSubmit={handleAdminSubmit} className="space-y-4">
                  {adminSubMode === 'signup' && (
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                        required
                      />
                    </div>
                  )}
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                      required
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold transition-all hover:-translate-y-1 shadow-xl shadow-slate-900/20"
                  >
                    {adminSubMode === 'login' ? <LogIn size={20} /> : <UserPlus size={20} />}
                    {adminSubMode === 'login' ? 'Login with ID' : 'Request Access'}
                  </button>
                </form>

                <div className="flex items-center justify-center gap-2">
                  <button 
                    onClick={() => setAdminSubMode(adminSubMode === 'login' ? 'signup' : 'login')}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 underline"
                  >
                    {adminSubMode === 'login' ? 'Need an account? Request access' : 'Already have an account? Login'}
                  </button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-100"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-slate-400 font-bold">Or continue with</span>
                  </div>
                </div>

                <button 
                  onClick={onLogin}
                  className="w-full flex items-center justify-center gap-3 py-3 border-2 border-slate-100 hover:bg-slate-50 text-slate-600 rounded-2xl font-bold transition-all"
                >
                  <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                  Google Login
                </button>

                <button 
                  onClick={onDemoLogin}
                  className="w-full flex items-center justify-center gap-3 py-3 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-2xl font-bold transition-all border border-emerald-100"
                >
                  <ShieldCheck size={18} />
                  Demo Access (Bypass)
                </button>

                <p className="text-center text-slate-400 text-[10px] uppercase tracking-wider font-bold">
                  New accounts require admin approval
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="patient"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {patientSubMode === 'login' ? 'Patient Login' : 'Register Account'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {patientSubMode === 'login' 
                      ? 'Enter your Patient ID and password to access your history.' 
                      : 'First time? Enter your Patient ID to set a new password.'}
                  </p>
                </div>

                <form onSubmit={handlePatientSubmit} className="space-y-4">
                  <div className="relative">
                    <Ticket size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text"
                      value={ticketId}
                      onChange={(e) => setTicketId(e.target.value)}
                      placeholder="Enter Patient ID"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-medium"
                      required
                    />
                  </div>
                  
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="password"
                      value={patientPassword}
                      onChange={(e) => setPatientPassword(e.target.value)}
                      placeholder={patientSubMode === 'login' ? "Password" : "Set New Password"}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-medium"
                      required
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold transition-all hover:-translate-y-1 shadow-xl shadow-emerald-500/20"
                  >
                    {patientSubMode === 'login' ? <LogIn size={20} /> : <UserPlus size={20} />}
                    {patientSubMode === 'login' ? 'Access History' : 'Register Account'}
                  </button>
                </form>

                <div className="flex items-center justify-center gap-2">
                  <button 
                    onClick={() => setPatientSubMode(patientSubMode === 'login' ? 'register' : 'login')}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 underline"
                  >
                    {patientSubMode === 'login' ? 'First time? Register with ID' : 'Already registered? Login'}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-3">
                  <div className="bg-blue-100 p-1.5 rounded-md text-blue-600 shrink-0">
                    <ShieldCheck size={14} />
                  </div>
                  <p className="text-[10px] text-blue-700 leading-relaxed">
                    Your Patient ID is located on your printed prescription or ID card.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
