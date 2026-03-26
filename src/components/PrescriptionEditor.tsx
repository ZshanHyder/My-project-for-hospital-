import React, { useState } from 'react';
import { Search, Plus, User, ArrowLeft, Save, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Patient, Prescription } from '../types';
import { PrescriptionForm } from './PrescriptionForm';
import { PatientSearch } from './PatientSearch';
import { NewPatientModal } from './NewPatientModal';

interface PrescriptionEditorProps {
  patients: Patient[];
  onSave: (p: Partial<Prescription>) => void;
  onNewPatient: (p: Partial<Patient>) => void;
  onCancel: () => void;
}

export function PrescriptionEditor({ patients, onSave, onNewPatient, onCancel }: PrescriptionEditorProps) {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <button 
          onClick={onCancel}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors"
        >
          <ArrowLeft size={20} />
          Cancel
        </button>
        <h1 className="text-3xl font-bold text-slate-900">Create Prescription</h1>
      </div>

      <AnimatePresence mode="wait">
        {!selectedPatient ? (
          <motion.div 
            key="search"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-xl font-bold text-slate-900">Who is the patient?</h2>
              <p className="text-slate-500">Search for an existing patient or add a new one</p>
            </div>
            
            <PatientSearch 
              patients={patients} 
              onSelect={setSelectedPatient} 
              onNew={() => setIsNewPatientModalOpen(true)} 
            />

            <div className="pt-8 border-t border-slate-200 text-center">
              <button 
                onClick={() => setIsNewPatientModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm"
              >
                <Plus size={20} className="text-emerald-500" />
                Add New Patient Record
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-500 p-2 rounded-lg text-white">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Selected Patient</p>
                  <p className="font-bold text-slate-900">{selectedPatient.name} • {selectedPatient.age}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedPatient(null)}
                className="text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider underline underline-offset-4"
              >
                Change Patient
              </button>
            </div>

            <PrescriptionForm 
              onSave={(data) => onSave({ ...data, patientId: selectedPatient.id, patientName: selectedPatient.name, patientAge: selectedPatient.age })} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      <NewPatientModal 
        isOpen={isNewPatientModalOpen} 
        onClose={() => setIsNewPatientModalOpen(false)} 
        onSave={onNewPatient} 
      />
    </div>
  );
}
