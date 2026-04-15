import React, { useState, useEffect } from 'react';
import { 
  Calendar, Clock, FileText, User, HeartPulse, 
  ChevronRight, Bell, CalendarDays, Stethoscope,
  Activity, AlertCircle
} from 'lucide-react';
import { Patient, Prescription, Appointment, UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';
import { PatientCard } from './PatientCard';

interface PatientDashboardProps {
  patient: Patient;
  prescriptions: Prescription[];
  appointments: Appointment[];
  doctors: UserProfile[];
  onLogout: () => void;
}

export function PatientDashboard({ patient, prescriptions, appointments, doctors, onLogout }: PatientDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'appointments' | 'doctors'>('overview');
  const [showCard, setShowCard] = useState(false);

  const upcomingAppointments = appointments
    .filter(a => a.status === 'scheduled' && new Date(a.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const latestPrescription = prescriptions[0];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 p-2 rounded-lg text-white">
                <HeartPulse size={20} />
              </div>
              <span className="font-bold text-slate-900 hidden sm:block">Patient Portal</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-slate-600 relative">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <div className="h-8 w-px bg-slate-100" />
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-900">{patient.name}</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">ID: {patient.id}</p>
                </div>
                <button 
                  onClick={() => setShowCard(true)}
                  className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <User size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 space-y-2">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'history', label: 'Medical History', icon: FileText },
              { id: 'appointments', label: 'Appointments', icon: CalendarDays },
              { id: 'doctors', label: 'Our Doctors', icon: Stethoscope },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                  activeTab === tab.id 
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10' 
                    : 'text-slate-500 hover:bg-white hover:text-slate-900'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
            <div className="pt-4 mt-4 border-t border-slate-200">
              <button 
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 transition-all"
              >
                <Clock size={18} />
                Logout
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Welcome Header */}
                  <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                    <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
                    <div className="relative z-10">
                      <h1 className="text-3xl font-bold tracking-tight">Welcome back, {patient.name.split(' ')[0]}!</h1>
                      <p className="text-slate-400 mt-2 max-w-md">Your health is our priority. Here's a quick summary of your recent activity and upcoming visits.</p>
                      <div className="flex gap-4 mt-6">
                        <button 
                          onClick={() => setActiveTab('appointments')}
                          className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-bold text-sm transition-all"
                        >
                          Book Appointment
                        </button>
                        <button 
                          onClick={() => setShowCard(true)}
                          className="px-6 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-sm transition-all backdrop-blur-sm"
                        >
                          View ID Card
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Next Appointment */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-slate-900">Next Appointment</h3>
                        <Calendar className="text-emerald-500" size={20} />
                      </div>
                      {upcomingAppointments.length > 0 ? (
                        <div className="space-y-4">
                          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                            <div className="bg-white p-3 rounded-lg shadow-sm text-center min-w-[60px]">
                              <p className="text-[10px] uppercase font-bold text-slate-400">{format(new Date(upcomingAppointments[0].date), 'MMM')}</p>
                              <p className="text-xl font-bold text-slate-900">{format(new Date(upcomingAppointments[0].date), 'dd')}</p>
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">{upcomingAppointments[0].doctorName}</p>
                              <p className="text-xs text-slate-500 flex items-center gap-1">
                                <Clock size={12} /> {upcomingAppointments[0].time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-sm text-slate-400 italic">No upcoming appointments</p>
                        </div>
                      )}
                    </div>

                    {/* Latest Prescription */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-slate-900">Latest Prescription</h3>
                        <FileText className="text-blue-500" size={20} />
                      </div>
                      {latestPrescription ? (
                        <div className="space-y-3">
                          <div className="p-4 bg-slate-50 rounded-xl">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Diagnosis</p>
                            <p className="text-sm font-bold text-slate-700 truncate">{latestPrescription.diagnosis.join(', ')}</p>
                          </div>
                          <button 
                            onClick={() => setActiveTab('history')}
                            className="w-full text-center text-xs font-bold text-blue-600 hover:underline"
                          >
                            View Full History
                          </button>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-sm text-slate-400 italic">No prescriptions found</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Reminders Section */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-amber-100 rounded-2xl">
                        <Bell className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">Reminders</h3>
                        <p className="text-sm text-slate-500">Important updates for you</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {appointments.filter(a => a.status === 'scheduled').length > 0 ? (
                        appointments.filter(a => a.status === 'scheduled').map(a => (
                          <div key={a.id} className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                            <Calendar className="w-5 h-5 text-amber-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-bold text-slate-900">Upcoming Appointment</p>
                              <p className="text-xs text-slate-600">
                                With {a.doctorName} on {format(new Date(a.date), 'MMM dd, yyyy')} at {a.time}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-6">
                          <p className="text-sm text-slate-500 italic">No active reminders</p>
                        </div>
                      )}
                      {prescriptions.length > 0 && (
                        <div className="flex items-start gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                          <FileText className="w-5 h-5 text-emerald-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">Latest Prescription Available</p>
                            <p className="text-xs text-slate-600">
                              Issued on {format(new Date(prescriptions[0].date), 'MMM dd, yyyy')}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {activeTab === 'history' && (
                <motion.div
                  key="history"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold text-slate-900">Medical History</h2>
                  <div className="space-y-4">
                    {prescriptions.map((pres) => (
                      <div key={pres.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{format(new Date(pres.date), 'MMMM dd, yyyy')}</p>
                            <h3 className="text-lg font-bold text-slate-900 mt-1">{pres.diagnosis.join(', ')}</h3>
                          </div>
                          <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            Prescription
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Medications</p>
                            <div className="flex flex-wrap gap-2">
                              {pres.medications.map((med, idx) => (
                                <span key={idx} className="bg-slate-50 text-slate-600 px-2 py-1 rounded-md text-xs font-medium border border-slate-100">
                                  {med.name} ({med.dosage})
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Treatment</p>
                            <p className="text-xs text-slate-600 leading-relaxed">{pres.treatment.join(', ')}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {prescriptions.length === 0 && (
                      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                        <FileText size={48} className="mx-auto text-slate-200 mb-4" />
                        <p className="text-slate-400 font-medium">No medical records found</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'appointments' && (
                <motion.div
                  key="appointments"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-slate-900">Appointments</h2>
                    <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">
                      New Booking
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {appointments.map((app) => (
                      <div key={app.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl ${
                            app.status === 'scheduled' ? 'bg-blue-50 text-blue-600' : 
                            app.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 
                            'bg-red-50 text-red-600'
                          }`}>
                            <Calendar size={24} />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{app.doctorName}</p>
                            <p className="text-xs text-slate-500">{format(new Date(app.date), 'EEE, MMM dd')} at {app.time}</p>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          app.status === 'scheduled' ? 'bg-blue-100 text-blue-700' : 
                          app.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 
                          'bg-red-100 text-red-700'
                        }`}>
                          {app.status}
                        </div>
                      </div>
                    ))}
                    {appointments.length === 0 && (
                      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                        <CalendarDays size={48} className="mx-auto text-slate-200 mb-4" />
                        <p className="text-slate-400 font-medium">No appointments scheduled</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'doctors' && (
                <motion.div
                  key="doctors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold text-slate-900">Our Specialists</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {doctors.map((doctor) => (
                      <div key={doctor.uid} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                            <User size={32} />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900">{doctor.displayName}</h3>
                            <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider">{doctor.specialization || 'Specialist'}</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {doctor.hospitalName} • {doctor.hospitalAddress}
                          </p>
                          <button className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg text-xs font-bold transition-all">
                            View Schedule
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* ID Card Modal */}
      <AnimatePresence>
        {showCard && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCard(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <div className="relative z-10 w-full max-w-sm">
              <PatientCard 
                patient={patient} 
                clinicInfo={doctors[0]} // Using first doctor's clinic info as fallback
              />
              <button 
                onClick={() => setShowCard(false)}
                className="absolute -top-12 right-0 text-white hover:text-emerald-400 transition-colors"
              >
                <AlertCircle size={32} />
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
