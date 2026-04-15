import React from 'react';
import { Printer, ArrowLeft, Calendar, User, ClipboardList, Pill, MapPin, Phone, MessageSquare, Edit2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Prescription, UserProfile } from '../types';
import { format } from 'date-fns';
import { WhatsAppButton } from './WhatsAppButton';

interface PrescriptionViewProps {
  prescription: Prescription;
  onBack: () => void;
  userProfile?: UserProfile | null;
  patientPhone?: string;
  onEdit?: () => void;
}

export function PrescriptionView({ prescription, onBack, userProfile, patientPhone, onEdit }: PrescriptionViewProps) {
  const handlePrint = () => {
    window.print();
  };

  const publicLink = `${window.location.origin}?view=prescription&id=${prescription.id}`;
  const whatsappMessage = `Hello ${prescription.patientName}, this is a digital prescription from ${userProfile?.displayName || 'Alkhair Dental Associates'}.\n\nView your prescription here: ${publicLink}\n\nDiagnosis: ${prescription.diagnosis.join(', ')}\n\nMedications:\n${prescription.medications.map(m => `- ${m.name}: ${m.dosage} for ${m.duration}`).join('\n')}\n\nAdvice: ${prescription.advice || 'N/A'}\n\nNext Visit: ${prescription.nextVisit || 'N/A'}`;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex justify-between items-center no-print">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>
        <div className="flex gap-4">
          {patientPhone && (
            <WhatsAppButton phone={patientPhone} message={whatsappMessage} />
          )}
          {onEdit && (
            <button 
              onClick={onEdit}
              className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-all"
            >
              <Edit2 size={20} />
              Edit
            </button>
          )}
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-1"
          >
            <Printer size={20} />
            Print Prescription
          </button>
        </div>
      </div>

      {/* Prescription Paper */}
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-200 print:shadow-none print:border-none print:rounded-none">
        {/* Header */}
        <div className="bg-slate-900 text-white p-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold tracking-widest uppercase border-b border-white/10 pb-2 inline-block">
                {userProfile?.hospitalName || 'Alkhair Dental Associates'}
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {/* Left Doctor */}
              <div className="text-center md:text-left space-y-1">
                {userProfile?.doctors && userProfile.doctors[0] ? (
                  <>
                    <h2 className="text-2xl font-serif italic text-emerald-400">{userProfile.doctors[0].name}</h2>
                    <p className="text-slate-400 text-[10px] font-medium leading-tight">{userProfile.doctors[0].qualifications}</p>
                    <p className="text-slate-400 text-[10px] uppercase tracking-wider">{userProfile.doctors[0].specialization}</p>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-serif italic text-emerald-400">{userProfile?.displayName || 'Dr. Asfar Hussain'}</h2>
                    <p className="text-slate-400 text-[10px] font-medium leading-tight">{userProfile?.specialization || 'BDS, FCPS, CHPE, C-Dental Implant, C-Endo, MFDS-1 (Ireland)'}</p>
                    <p className="text-slate-400 text-[10px] uppercase tracking-wider">Consultant Dental Maxillofacial Surgeon</p>
                  </>
                )}
              </div>

              {/* Center Logo & Middle Doctor */}
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center p-2 shadow-lg">
                  <img src="https://picsum.photos/seed/dental/100/100" alt="Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                {userProfile?.doctors && userProfile.doctors[2] && (
                  <div className="text-center space-y-1">
                    <h2 className="text-xl font-serif italic text-emerald-400">{userProfile.doctors[2].name}</h2>
                    <p className="text-slate-400 text-[9px] font-medium leading-tight">{userProfile.doctors[2].qualifications}</p>
                    <p className="text-slate-400 text-[9px] uppercase tracking-wider">{userProfile.doctors[2].specialization}</p>
                  </div>
                )}
              </div>

              {/* Right Doctor */}
              <div className="text-center md:text-right space-y-1">
                {userProfile?.doctors && userProfile.doctors[1] && (
                  <>
                    <h2 className="text-2xl font-serif italic text-emerald-400">{userProfile.doctors[1].name}</h2>
                    <p className="text-slate-400 text-[10px] font-medium leading-tight">{userProfile.doctors[1].qualifications}</p>
                    <p className="text-slate-400 text-[10px] uppercase tracking-wider">{userProfile.doctors[1].specialization}</p>
                  </>
                )}
              </div>
            </div>

            {/* Timing Bar */}
            <div className="mt-6 flex justify-center">
              <div className="bg-emerald-500/20 border border-emerald-500/30 px-6 py-1.5 rounded-full">
                <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                  Timing Monday to Saturday: 3:00 pm to 9:00 pm
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Patient Details Bar */}
        <div className="bg-slate-50 border-y border-slate-100 px-10 py-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <User size={18} className="text-emerald-500" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Patient Name</p>
              <p className="font-bold text-slate-900">{prescription.patientName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-emerald-500" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Age</p>
              <p className="font-bold text-slate-900">{prescription.patientAge}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-emerald-500" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Date</p>
              <p className="font-bold text-slate-900">{format(new Date(prescription.date), 'dd/MM/yyyy')}</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-10 grid grid-cols-1 md:grid-cols-12 gap-10 min-h-[600px]">
          {/* Left Column: Dx & Tx */}
          <div className="md:col-span-4 space-y-10 border-r border-slate-100 pr-10">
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
          <div className="md:col-span-8 space-y-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl font-serif italic text-slate-900">Rx</span>
              <div className="h-px flex-1 bg-slate-100" />
            </div>

            <div className="space-y-6">
              {prescription.medications.map((med, i) => (
                <div key={i} className="flex justify-between items-start group">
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
        <div className="bg-slate-50 p-8 border-t border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-600 text-sm">
                <Phone size={14} className="text-emerald-500" />
                <span className="font-bold">Appointment:</span> {userProfile?.hospitalPhone || 'Arslan Ahmed, Ghulam Rasool 0337-1273247, 074-4750601'}
              </div>
              <div className="flex items-start gap-2 text-slate-600 text-sm">
                <MapPin size={14} className="text-emerald-500 mt-1 shrink-0" />
                <span>{userProfile?.hospitalAddress || 'Larkana General Hospital Main Commissioner Road Near Linar Hospital, Opp. Mehfil Hotel Larkana.'}</span>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-end">
              <div className="w-48 h-px bg-slate-300 mb-2" />
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Doctor's Signature</p>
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
          @page { margin: 0; }
        }
      `}</style>
    </motion.div>
  );
}
