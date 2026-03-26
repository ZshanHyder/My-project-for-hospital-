import React from 'react';
import { LogIn, FileText, ShieldCheck, HeartPulse } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthProps {
  onLogin: () => void;
}

export function Auth({ onLogin }: AuthProps) {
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

        <div className="p-10 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                <FileText size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Digital Prescriptions</p>
                <p className="text-xs text-slate-500">Create and manage patient records</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Secure Records</p>
                <p className="text-xs text-slate-500">Encrypted and private patient data</p>
              </div>
            </div>
          </div>

          <button 
            onClick={onLogin}
            className="w-full flex items-center justify-center gap-3 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold transition-all hover:-translate-y-1 shadow-xl shadow-slate-900/20"
          >
            <LogIn size={20} />
            Login to Portal
          </button>

          <p className="text-center text-slate-400 text-xs">
            Restricted access for authorized medical personnel only.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
