import React from 'react';
import { User, Phone, Calendar, Hash, Share2, HeartPulse, MapPin } from 'lucide-react';
import { Patient, UserProfile } from '../types';
import { motion } from 'motion/react';

interface PatientCardProps {
  patient: Patient;
  clinicInfo?: Partial<UserProfile>;
}

export function PatientCard({ patient, clinicInfo }: PatientCardProps) {
  const shareToWhatsApp = () => {
    const text = `*Patient ID Card - ${clinicInfo?.hospitalName || 'Alkhair Dental'}*\n\n` +
      `*Name:* ${patient.name}\n` +
      `*Patient ID:* ${patient.id}\n` +
      `*Age/Gender:* ${patient.age} / ${patient.gender || 'N/A'}\n` +
      `*Joined:* ${new Date(patient.createdAt).toLocaleDateString()}\n\n` +
      `*Clinic:* ${clinicInfo?.hospitalName || 'Dr. Asfar Hussain'}\n` +
      `*Address:* ${clinicInfo?.hospitalAddress || 'N/A'}\n` +
      `*Phone:* ${clinicInfo?.hospitalPhone || 'N/A'}\n\n` +
      `Use your Patient ID to log in and view your history.`;
    
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-sm mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100"
    >
      {/* Card Header */}
      <div className="bg-slate-900 p-6 text-white relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2 rounded-xl">
              <HeartPulse size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">{clinicInfo?.hospitalName || 'Alkhair Dental'}</h3>
              <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Patient Identity</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase font-bold">Valid Since</p>
            <p className="text-xs font-bold">{new Date(patient.createdAt).getFullYear()}</p>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-8 space-y-6 relative">
        <div className="flex justify-center -mt-16 mb-4">
          <div className="w-24 h-24 bg-white rounded-3xl shadow-xl p-1 border-4 border-white overflow-hidden">
            <div className="w-full h-full bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
              <User size={48} />
            </div>
          </div>
        </div>

        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{patient.name}</h2>
          <div className="flex items-center justify-center gap-2 text-slate-500 text-sm font-medium">
            <Hash size={14} className="text-emerald-500" />
            <span>ID: {patient.id}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Age / Gender</p>
            <p className="text-sm font-bold text-slate-700">{patient.age} / {patient.gender || 'N/A'}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Contact</p>
            <p className="text-sm font-bold text-slate-700">{patient.phone || 'N/A'}</p>
          </div>
        </div>

        <div className="space-y-1 pt-4 border-t border-slate-50">
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Clinic Location</p>
          <div className="flex items-start gap-2">
            <MapPin size={14} className="text-emerald-500 mt-0.5 shrink-0" />
            <p className="text-xs font-medium text-slate-600 leading-relaxed">
              {clinicInfo?.hospitalAddress || 'Address not set'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 flex gap-3">
          <button 
            onClick={shareToWhatsApp}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold transition-all shadow-lg shadow-emerald-500/20"
          >
            <Share2 size={18} />
            Share WhatsApp
          </button>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="h-2 bg-emerald-500 w-full" />
    </motion.div>
  );
}
