import React from 'react';
import { Prescription } from '../types';
import { format } from 'date-fns';

interface PrescriptionPrintViewProps {
  prescription: Prescription;
}

export function PrescriptionPrintView({ prescription }: PrescriptionPrintViewProps) {
  return (
    <div className="hidden print:block bg-white p-0 m-0 w-full h-full text-slate-900 font-serif">
      {/* Header */}
      <div className="border-b-4 border-slate-900 p-8 flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold uppercase tracking-tighter">Alkhair Dental Associates</h1>
          <h2 className="text-3xl italic font-serif">Dr. Asfar Hussain</h2>
          <p className="text-xs font-medium">BDS, FCPS, CHPE, C-Dental Implant, C-Endo, MFDS-1 (Ireland)</p>
          <p className="text-[10px] uppercase tracking-widest font-bold">Consultant Dental Maxillofacial Surgeon</p>
          <p className="text-[10px]">Bibi Aseefa Dental College Larkana</p>
        </div>
        <div className="text-right space-y-1">
          <div className="border border-slate-900 p-2 rounded">
            <p className="text-[10px] font-bold uppercase">Timing</p>
            <p className="text-xs font-bold">3 pm to 9 pm</p>
            <p className="text-[8px] font-bold uppercase">Sunday: 11 am to 5 pm</p>
          </div>
        </div>
      </div>

      {/* Patient Info */}
      <div className="border-b border-slate-300 px-8 py-3 grid grid-cols-3 gap-4 text-sm font-bold">
        <div className="flex gap-2">
          <span className="uppercase text-[10px] text-slate-500">Name:</span>
          <span>{prescription.patientName}</span>
        </div>
        <div className="flex gap-2">
          <span className="uppercase text-[10px] text-slate-500">Age:</span>
          <span>{prescription.patientAge}</span>
        </div>
        <div className="flex gap-2">
          <span className="uppercase text-[10px] text-slate-500">Date:</span>
          <span>{format(new Date(prescription.date), 'dd/MM/yyyy')}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-8 grid grid-cols-12 gap-8 min-h-[600px]">
        {/* Left Column */}
        <div className="col-span-4 border-r border-slate-200 pr-8 space-y-8">
          <div className="space-y-2">
            <h3 className="text-lg font-bold italic border-b border-slate-900 w-fit pr-4">Dx</h3>
            <ul className="space-y-1 text-sm">
              {prescription.diagnosis.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold italic border-b border-slate-900 w-fit pr-4">Tx</h3>
            <ul className="space-y-1 text-sm">
              {prescription.treatment.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-8 space-y-6">
          <div className="text-4xl italic font-bold mb-4">Rx</div>
          <div className="space-y-4">
            {prescription.medications.map((med, i) => (
              <div key={i} className="flex justify-between items-start">
                <div>
                  <p className="text-base font-bold">{med.name}</p>
                  <p className="text-xs italic text-slate-600">{med.instructions}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold italic">{med.dosage}</p>
                  <p className="text-[10px] uppercase font-bold text-slate-500">{med.duration}</p>
                </div>
              </div>
            ))}
          </div>

          {prescription.advice && (
            <div className="mt-10 pt-6 border-t border-slate-100">
              <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Advice</p>
              <p className="text-sm italic">{prescription.advice}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-slate-300 p-8">
        <div className="grid grid-cols-2 gap-4 text-[10px]">
          <div className="space-y-1">
            <p><span className="font-bold">Appointment:</span> Arslan Ahmed, Ghulam Rasool 0337-1273247, 074-4750601</p>
            <p>Larkana General Hospital Main Commissioner Road Near Linar Hospital, Opp. Mehfil Hotel Larkana.</p>
          </div>
          <div className="flex flex-col items-end justify-end">
            <div className="w-40 h-px bg-slate-900 mb-1" />
            <p className="font-bold uppercase tracking-widest">Doctor's Signature</p>
          </div>
        </div>
      </div>
    </div>
  );
}
