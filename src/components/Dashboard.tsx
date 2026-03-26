import React from 'react';
import { Search, Plus, FileText, Users, TrendingUp, Clock, Hospital, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Prescription, UserProfile } from '../types';
import { format } from 'date-fns';

interface DashboardProps {
  prescriptions: Prescription[];
  onNewPrescription: () => void;
  onViewPrescription: (p: Prescription) => void;
  userProfile?: UserProfile | null;
}

export function Dashboard({ prescriptions, onNewPrescription, onViewPrescription, userProfile }: DashboardProps) {
  const stats = [
    { label: 'Total Prescriptions', value: prescriptions.length, icon: FileText, color: 'bg-blue-500' },
    { label: 'Today Patients', value: prescriptions.filter(p => p.date === format(new Date(), 'yyyy-MM-dd')).length, icon: Users, color: 'bg-emerald-500' },
    { label: 'This Month', value: prescriptions.filter(p => p.date.startsWith(format(new Date(), 'yyyy-MM'))).length, icon: TrendingUp, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <Users size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Welcome, {userProfile?.displayName || 'Dr. Asfar Hussain'}</h1>
            <p className="text-slate-500 mt-1">{userProfile?.specialization || 'Consultant Dental Surgeon'}</p>
          </div>
        </div>
        <button 
          onClick={onNewPrescription}
          className="flex items-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-1"
        >
          <Plus size={24} />
          New Prescription
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4"
            >
              <div className={`${stat.color} p-3 rounded-xl text-white`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hospital Info Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl space-y-4"
        >
          <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-widest text-xs">
            <Hospital size={14} />
            Clinic Information
          </div>
          <h3 className="text-xl font-bold">{userProfile?.hospitalName || 'Alkhair Dental Associates'}</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 text-slate-400 text-sm">
              <MapPin size={16} className="text-emerald-500 mt-1 shrink-0" />
              <span>{userProfile?.hospitalAddress || 'Larkana General Hospital, Main Commissioner Road, Larkana.'}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 text-sm">
              <Phone size={16} className="text-emerald-500 shrink-0" />
              <span>{userProfile?.hospitalPhone || '0337-1273247'}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Prescriptions */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Clock size={18} className="text-emerald-500" />
            Recent Prescriptions
          </h3>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search patients..."
              className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none w-64"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-4">Patient Name</th>
                <th className="px-6 py-4">Age</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Diagnosis</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {prescriptions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                    No prescriptions found. Start by creating a new one.
                  </td>
                </tr>
              ) : (
                prescriptions.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 font-medium text-slate-900">{p.patientName}</td>
                    <td className="px-6 py-4 text-slate-600">{p.patientAge}</td>
                    <td className="px-6 py-4 text-slate-600">{format(new Date(p.date), 'MMM dd, yyyy')}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {p.diagnosis.slice(0, 2).map((d, i) => (
                          <span key={i} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-[10px] font-bold uppercase">
                            {d}
                          </span>
                        ))}
                        {p.diagnosis.length > 2 && <span className="text-[10px] text-slate-400">+{p.diagnosis.length - 2} more</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => onViewPrescription(p)}
                        className="text-emerald-600 hover:text-emerald-700 font-bold text-sm"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
