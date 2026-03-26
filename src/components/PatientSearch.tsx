import React, { useState } from 'react';
import { Search, User, Plus } from 'lucide-react';
import { Patient } from '../types';

interface PatientSearchProps {
  patients: Patient[];
  onSelect: (p: Patient) => void;
  onNew: () => void;
}

export function PatientSearch({ patients, onSelect, onNew }: PatientSearchProps) {
  const [query, setQuery] = useState('');

  const filtered = patients.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.phone?.includes(query)
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search patient by name or phone..."
          className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm transition-all"
        />
      </div>

      {query && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden max-h-64 overflow-y-auto">
          {filtered.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {filtered.map(p => (
                <button 
                  key={p.id}
                  onClick={() => onSelect(p)}
                  className="w-full px-6 py-4 text-left hover:bg-slate-50 flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-600">
                      <User size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{p.name}</p>
                      <p className="text-xs text-slate-500">{p.age} • {p.phone || 'No phone'}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">Select</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center space-y-4">
              <p className="text-slate-500 text-sm italic">No patient found matching "{query}"</p>
              <button 
                onClick={onNew}
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-bold hover:bg-emerald-600 transition-colors"
              >
                <Plus size={16} />
                Add as New Patient
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
