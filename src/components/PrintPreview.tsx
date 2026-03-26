import React from 'react';
import { Printer, X, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Prescription } from '../types';
import { format } from 'date-fns';

interface PrintPreviewProps {
  prescription: Prescription;
  onClose: () => void;
}

export function PrintPreview({ prescription, onClose }: PrintPreviewProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-900/90 backdrop-blur-md overflow-y-auto p-4 md:p-10 no-print">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center text-white">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 hover:text-emerald-400 font-medium transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Editor
          </button>
          <div className="flex gap-4">
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-1"
            >
              <Printer size={20} />
              Print Now
            </button>
            <button 
              onClick={onClose}
              className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Paper Container */}
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-200 print:shadow-none print:border-none print:rounded-none">
          {/* Header */}
          <div className="bg-slate-900 text-white p-10 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight uppercase">Alkhair Dental Associates</h1>
              <h2 className="text-4xl font-serif italic text-emerald-400">Dr. Asfar Hussain</h2>
              <p className="text-slate-400 text-sm font-medium">BDS, FCPS, CHPE, C-Dental Implant, C-Endo, MFDS-1 (Ireland)</p>
              <p className="text-slate-400 text-xs uppercase tracking-widest">Consultant Dental Maxillofacial Surgeon</p>
              <p className="text-slate-400 text-xs">Bibi Aseefa Dental College Larkana</p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
              <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-lg">
                <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Timing</p>
                <p className="text-sm font-medium">3 pm to 9 pm</p>
                <p className="text-emerald-400 text-[10px] font-bold uppercase mt-1">Sunday: 11 am to 5 pm</p>
              </div>
            </div>
          </div>

          {/* Patient Details Bar */}
          <div className="bg-slate-50 border-y border-slate-100 px-10 py-4 grid grid-cols-3 gap-4">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Patient Name</p>
              <p className="font-bold text-slate-900">{prescription.patientName}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Age</p>
              <p className="font-bold text-slate-900">{prescription.patientAge}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Date</p>
              <p className="font-bold text-slate-900">{format(new Date(prescription.date), 'dd/MM/yyyy')}</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-10 grid grid-cols-12 gap-10 min-h-[600px]">
            {/* Left Column: Dx & Tx */}
            <div className="col-span-4 space-y-10 border-r border-slate-100 pr-10">
              <div className="space-y-4">
                <h3 className="text-xl font-serif italic text-slate-900 border-b-2 border-emerald-500 w-fit pr-4">Dx</h3>
                <ul className="space-y-2">
                  {prescription.diagnosis.map((d, i) => (
                    <li key={i} className="text-slate-700 font-medium leading-relaxed">{d}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-serif italic text-slate-900 border-b-2 border-emerald-500 w-fit pr-4">Tx</h3>
                <ul className="space-y-2">
                  {prescription.treatment.map((t, i) => (
                    <li key={i} className="text-slate-700 font-medium leading-relaxed">{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Rx */}
            <div className="col-span-8 space-y-8">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-serif italic text-slate-900">Rx</span>
                <div className="h-px flex-1 bg-slate-100" />
              </div>

              <div className="space-y-6">
                {prescription.medications.map((med, i) => (
                  <div key={i} className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-lg font-bold text-slate-900">{med.name}</p>
                      <p className="text-sm text-slate-500 font-medium italic">{med.instructions}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-lg font-serif italic text-emerald-600 font-bold">{med.dosage}</p>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{med.duration}</p>
                    </div>
                  </div>
                ))}
              </div>

              {prescription.advice && (
                <div className="mt-12 pt-8 border-t border-slate-100">
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-2">Additional Advice</p>
                  <p className="text-slate-700 italic leading-relaxed">{prescription.advice}</p>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-50 p-8 border-t border-slate-200 mt-auto">
            <div className="grid grid-cols-2 gap-6 items-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-600 text-[10px]">
                  <span className="font-bold">Appointment:</span> Arslan Ahmed, Ghulam Rasool 0337-1273247, 074-4750601
                </div>
                <div className="flex items-start gap-2 text-slate-600 text-[10px]">
                  <span>Larkana General Hospital Main Commissioner Road Near Linar Hospital, Opp. Mehfil Hotel Larkana.</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="w-48 h-px bg-slate-300 mb-2" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Doctor's Signature</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body { background: white !important; }
          .no-print { display: none !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          .print\\:border-none { border: none !important; }
          .print\\:rounded-none { border-radius: 0 !important; }
          .fixed { position: relative !important; inset: 0 !important; padding: 0 !important; background: none !important; backdrop-filter: none !important; }
          .max-w-4xl { max-width: 100% !important; }
          @page { margin: 0; size: auto; }
        }
      `}</style>
    </div>
  );
}
