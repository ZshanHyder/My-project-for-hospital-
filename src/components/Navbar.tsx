import React from 'react';
import { LogOut, Menu, User, PlusCircle, FileText, Users, Settings as SettingsIcon, HelpCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
  currentPage: string;
}

export function Navbar({ onNavigate, onLogout, currentPage }: NavbarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FileText },
    { id: 'new-prescription', label: 'New Prescription', icon: PlusCircle },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
    { id: 'support', label: 'Support', icon: HelpCircle },
  ];

  return (
    <nav className="bg-slate-900 text-white h-16 flex items-center justify-between px-6 sticky top-0 z-50 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="bg-emerald-500 p-2 rounded-lg">
          <FileText size={24} className="text-white" />
        </div>
        <span className="font-bold text-xl tracking-tight hidden sm:block">Alkhair Dental</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                currentPage === item.id 
                  ? "bg-emerald-500/20 text-emerald-400" 
                  : "hover:bg-slate-800 text-slate-300"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>
        
        <div className="h-8 w-px bg-slate-700 mx-2 hidden md:block" />
        
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-slate-300 hover:text-red-400 transition-colors"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium hidden sm:block">Logout</span>
        </button>
      </div>
    </nav>
  );
}
