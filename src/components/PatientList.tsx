import React from 'react';
import { Search, User, Phone, Calendar, Plus, MoreVertical, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Patient } from '../types';
import { format } from 'date-fns';

interface PatientListProps {
  patients: Patient[];
  onNewPatient: () => void;
  onViewPatient: (p: Patient) => void;
  onDeletePatient: (id: string) => void;
}

export function PatientList({ patients, onNewPatient, onViewPatient, onDeletePatient }: PatientListProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Patient Records</h1>
          <p className="text-slate-500 mt-1">Manage and view all patient history</p>
        </div>
        <button 
          onClick={onNewPatient}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-1"
        >
          <Plus size={20} />
          Add New Patient
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <User size={18} className="text-emerald-500" />
            All Patients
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {patients.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-400 italic">
              No patient records found.
            </div>
          ) : (
            patients.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-slate-50 border border-slate-100 p-5 rounded-xl hover:shadow-md transition-all cursor-pointer group"
                onClick={() => onViewPatient(p)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-emerald-500/10 p-3 rounded-lg text-emerald-600">
                    <User size={24} />
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm('Are you sure you want to delete this patient and all their history?')) {
                        onDeletePatient(p.id);
                      }
                    }}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{p.name}</h4>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar size={14} />
                    <span>Age: {p.age}</span>
                  </div>
                  {p.phone && (
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Phone size={14} />
                      <span>{p.phone}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-slate-200 mt-3 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Registered</span>
                    <span className="text-xs font-medium text-slate-600">{format(new Date(p.createdAt), 'MMM dd, yyyy')}</span>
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
