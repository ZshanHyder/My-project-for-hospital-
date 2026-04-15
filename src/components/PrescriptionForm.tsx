import React, { useState } from 'react';
import { Plus, Trash2, Save, Printer, User, Calendar, ClipboardList, Pill } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Medication, Prescription } from '../types';
import { format } from 'date-fns';

interface PrescriptionFormProps {
  onSave: (prescription: Partial<Prescription>) => void;
  initialData?: Prescription;
  onCancel?: () => void;
}

export function PrescriptionForm({ onSave, initialData, onCancel }: PrescriptionFormProps) {
  const [patientName, setPatientName] = useState(initialData?.patientName || '');
  const [patientAge, setPatientAge] = useState(initialData?.patientAge || '');
  const [date, setDate] = useState(initialData?.date || format(new Date(), 'yyyy-MM-dd'));
  const [diagnosis, setDiagnosis] = useState<string[]>(initialData?.diagnosis || ['']);
  const [treatment, setTreatment] = useState<string[]>(initialData?.treatment || ['']);
  const [medications, setMedications] = useState<Medication[]>(initialData?.medications || [
    { name: '', dosage: '', duration: '' }
  ]);
  const [advice, setAdvice] = useState(initialData?.advice || '');
  const [notes, setNotes] = useState(initialData?.notes || '');

  const addDiagnosis = () => setDiagnosis([...diagnosis, '']);
  const removeDiagnosis = (index: number) => setDiagnosis(diagnosis.filter((_, i) => i !== index));
  const updateDiagnosis = (index: number, value: string) => {
    const newDx = [...diagnosis];
    newDx[index] = value;
    setDiagnosis(newDx);
  };

  const addTreatment = () => setTreatment([...treatment, '']);
  const removeTreatment = (index: number) => setTreatment(treatment.filter((_, i) => i !== index));
  const updateTreatment = (index: number, value: string) => {
    const newTx = [...treatment];
    newTx[index] = value;
    setTreatment(newTx);
  };

  const addMedication = () => setMedications([...medications, { name: '', dosage: '', duration: '' }]);
  const removeMedication = (index: number) => setMedications(medications.filter((_, i) => i !== index));
  const updateMedication = (index: number, field: keyof Medication, value: string) => {
    const newMeds = [...medications];
    newMeds[index] = { ...newMeds[index], [field]: value };
    setMedications(newMeds);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      patientName,
      patientAge,
      date,
      diagnosis: diagnosis.filter(d => d.trim() !== ''),
      treatment: treatment.filter(t => t.trim() !== ''),
      medications: medications.filter(m => m.name.trim() !== ''),
      advice,
      notes,
      createdAt: initialData?.createdAt || new Date().toISOString(),
      patientId: initialData?.patientId || ''
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
    >
      <div className="bg-slate-900 px-8 py-6 text-white flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">{initialData ? 'Edit Prescription' : 'New Prescription'}</h2>
          <p className="text-slate-400 text-sm mt-1">
            {initialData ? 'Update the prescription information' : 'Fill in the patient details and prescription information'}
          </p>
        </div>
        <div className="flex gap-3">
          {onCancel && (
            <button 
              type="button"
              onClick={onCancel}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-sm font-medium"
            >
              Cancel
            </button>
          )}
          <button 
            onClick={handleSubmit}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg transition-colors text-sm font-medium"
          >
            <Save size={18} />
            {initialData ? 'Update Prescription' : 'Save Prescription'}
          </button>
        </div>
      </div>

      <form className="p-8 space-y-8">
        {/* Patient Info */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <User size={16} className="text-emerald-500" />
              Patient Name
            </label>
            <input 
              type="text" 
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="e.g. Mazhar Ali"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Calendar size={16} className="text-emerald-500" />
              Age
            </label>
            <input 
              type="text" 
              value={patientAge}
              onChange={(e) => setPatientAge(e.target.value)}
              placeholder="e.g. 41 Years"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Calendar size={16} className="text-emerald-500" />
              Date
            </label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Diagnosis & Treatment */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                  <ClipboardList size={18} className="text-emerald-500" />
                  Diagnosis (Dx)
                </label>
                <button 
                  type="button" 
                  onClick={addDiagnosis}
                  className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center gap-1"
                >
                  <Plus size={16} /> Add
                </button>
              </div>
              {diagnosis.map((dx, index) => (
                <div key={index} className="flex gap-2">
                  <input 
                    type="text" 
                    value={dx}
                    onChange={(e) => updateDiagnosis(index, e.target.value)}
                    placeholder="e.g. Generalized aggressive periodontitis"
                    className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                  {diagnosis.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removeDiagnosis(index)}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                  <ClipboardList size={18} className="text-emerald-500" />
                  Treatment (Tx)
                </label>
                <button 
                  type="button" 
                  onClick={addTreatment}
                  className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center gap-1"
                >
                  <Plus size={16} /> Add
                </button>
              </div>
              {treatment.map((tx, index) => (
                <div key={index} className="flex gap-2">
                  <input 
                    type="text" 
                    value={tx}
                    onChange={(e) => updateTreatment(index, e.target.value)}
                    placeholder="e.g. Advised X-Ray OPG"
                    className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                  {treatment.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removeTreatment(index)}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Medications */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                <Pill size={18} className="text-emerald-500" />
                Medications (Rx)
              </label>
              <button 
                type="button" 
                onClick={addMedication}
                className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center gap-1"
              >
                <Plus size={16} /> Add Medicine
              </button>
            </div>
            <div className="space-y-3">
              {medications.map((med, index) => (
                <div key={index} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-3">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={med.name}
                      onChange={(e) => updateMedication(index, 'name', e.target.value)}
                      placeholder="Medicine Name (e.g. Tab. Augmentin 625mg)"
                      className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                    <button 
                      type="button" 
                      onClick={() => removeMedication(index)}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      value={med.dosage}
                      onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                      placeholder="Dosage (e.g. 1+0+1)"
                      className="px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                    />
                    <input 
                      type="text" 
                      value={med.duration}
                      onChange={(e) => updateMedication(index, 'duration', e.target.value)}
                      placeholder="Duration (e.g. 3 days)"
                      className="px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Patient Advice (Visible to Patient)</label>
            <textarea 
              value={advice}
              onChange={(e) => setAdvice(e.target.value)}
              placeholder="Instructions for the patient..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none min-h-[100px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Internal Consultation Notes (Private)</label>
            <textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Internal notes for medical history..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none min-h-[100px]"
            />
          </div>
        </div>
      </form>
    </motion.div>
  );
}
