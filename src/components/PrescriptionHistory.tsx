import React from 'react';
import { Search, FileText, Calendar, User, Eye, Printer, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Prescription } from '../types';
import { format } from 'date-fns';

interface PrescriptionHistoryProps {
  prescriptions: Prescription[];
  onView: (p: Prescription) => void;
  onDelete: (id: string) => void;
}

export function PrescriptionHistory({ prescriptions, onView, onDelete }: PrescriptionHistoryProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Prescription History</h1>
          <p className="text-slate-500 mt-1">View and manage all patient prescriptions</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <FileText size={18} className="text-emerald-500" />
            All Prescriptions
          </h3>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search prescriptions..."
              className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none w-64"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {prescriptions.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-400 italic">
              No prescription history found.
            </div>
          ) : (
            prescriptions.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-slate-50 border border-slate-100 p-5 rounded-xl hover:shadow-md transition-all cursor-pointer group"
                onClick={() => onView(p)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-blue-500/10 p-3 rounded-lg text-blue-600">
                    <FileText size={24} />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm('Are you sure you want to delete this prescription?')) {
                          onDelete(p.id);
                        }
                      }}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-emerald-500 transition-colors">
                      <Eye size={18} />
                    </button>
                  </div>
                </div>
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{p.patientName}</h4>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar size={14} />
                    <span>{format(new Date(p.date), 'MMM dd, yyyy')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <User size={14} />
                    <span>Age: {p.patientAge}</span>
                  </div>
                  <div className="pt-3 border-t border-slate-200 mt-3">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Diagnosis</p>
                    <div className="flex flex-wrap gap-1">
                      {p.diagnosis.slice(0, 2).map((d, i) => (
                        <span key={i} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-[10px] font-bold uppercase">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
