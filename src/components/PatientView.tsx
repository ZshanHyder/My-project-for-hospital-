import React from 'react';
import { ArrowLeft, User, Calendar, Phone, FileText, Plus, Clock, MessageSquare, Edit2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Patient, Prescription } from '../types';
import { format } from 'date-fns';
import { WhatsAppButton } from './WhatsAppButton';

interface PatientViewProps {
  patient: Patient;
  prescriptions: Prescription[];
  onBack: () => void;
  onNewPrescription: () => void;
  onViewPrescription: (p: Prescription) => void;
  onEdit: () => void;
}

export function PatientView({ patient, prescriptions, onBack, onNewPrescription, onViewPrescription, onEdit }: PatientViewProps) {
  const patientPrescriptions = prescriptions.filter(p => p.patientId === patient.id);
  const lastPrescription = patientPrescriptions[0]; // Assuming sorted by date

  const reminderMessage = `Hello ${patient.name}, this is a reminder from Alkhair Dental Associates regarding your dental care. Please let us know if you have any questions or would like to schedule your next visit.`;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Patients
        </button>
        <div className="flex gap-4">
          {patient.phone && (
            <WhatsAppButton 
              phone={patient.phone} 
              message={reminderMessage} 
              className="bg-slate-900 hover:bg-slate-800"
            />
          )}
          <button 
            onClick={onEdit}
            className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-all"
          >
            <Edit2 size={20} />
            Edit Profile
          </button>
          <button 
            onClick={onNewPrescription}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-1"
          >
            <Plus size={20} />
            New Prescription
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Patient Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center space-y-4">
            <div className="bg-emerald-500/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-emerald-600">
              <User size={48} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{patient.name}</h2>
              <p className="text-slate-500 font-medium">{patient.gender || 'Male'} • {patient.age}</p>
            </div>
            <div className="pt-6 border-t border-slate-100 space-y-3">
              <div className="flex items-center gap-3 text-slate-600">
                <Phone size={18} className="text-emerald-500" />
                <span>{patient.phone || 'No phone provided'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Calendar size={18} className="text-emerald-500" />
                <span>Registered: {format(new Date(patient.createdAt), 'MMM dd, yyyy')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Prescription History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-2">
              <Clock size={18} className="text-emerald-500" />
              <h3 className="font-bold text-slate-900">Prescription History</h3>
            </div>
            
            <div className="divide-y divide-slate-100">
              {patientPrescriptions.length === 0 ? (
                <div className="p-12 text-center text-slate-400 italic">
                  No prescription history for this patient.
                </div>
              ) : (
                patientPrescriptions.map((p) => (
                  <div 
                    key={p.id} 
                    className="p-6 hover:bg-slate-50 transition-colors cursor-pointer flex justify-between items-center group"
                    onClick={() => onViewPrescription(p)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-500/10 p-3 rounded-lg text-blue-600">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{format(new Date(p.date), 'MMM dd, yyyy')}</p>
                        <p className="text-sm text-slate-500">{p.diagnosis.join(', ')}</p>
                      </div>
                    </div>
                    <button className="text-emerald-600 hover:text-emerald-700 font-bold text-sm">
                      View
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
