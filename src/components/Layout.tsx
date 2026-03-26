import React from 'react';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  currentPage: string;
}

export function Layout({ children, onNavigate, onLogout, currentPage }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar onNavigate={onNavigate} onLogout={onLogout} currentPage={currentPage} />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-slate-500 text-sm">
        <p>© 2026 Alkhair Dental Associates. All rights reserved.</p>
        <p className="mt-1">Dr. Asfar Hussain - BDS, FCPS, CHPE</p>
      </footer>
    </div>
  );
}
