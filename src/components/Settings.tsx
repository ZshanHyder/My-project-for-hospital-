import React, { useState, useEffect } from 'react';
import { Save, Hospital, User, Phone, MapPin, Stethoscope, Plus, Trash2, GraduationCap, Briefcase, ShieldCheck, Check, X } from 'lucide-react';
import { UserProfile, DoctorInfo } from '../types';
import { doc, updateDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';

interface SettingsProps {
  userProfile: UserProfile;
  onUpdate: (profile: UserProfile) => void;
}

export function Settings({ userProfile, onUpdate }: SettingsProps) {
  const [formData, setFormData] = useState<UserProfile>({
    ...userProfile,
    doctors: userProfile.doctors || []
  });
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const [newDoctor, setNewDoctor] = useState<Partial<DoctorInfo>>({
    name: '',
    specialization: '',
    qualifications: '',
    position: ''
  });

  const [pendingAdmins, setPendingAdmins] = useState<UserProfile[]>([]);
  const [isLoadingAdmins, setIsLoadingAdmins] = useState(false);

  const isSuperAdmin = userProfile.email === 'zshanhyder2@gmail.com';

  useEffect(() => {
    if (isSuperAdmin) {
      fetchPendingAdmins();
    }
  }, [isSuperAdmin]);

  const fetchPendingAdmins = async () => {
    setIsLoadingAdmins(true);
    try {
      const q = query(collection(db, 'users'), where('isApproved', '==', false));
      const querySnapshot = await getDocs(q);
      const admins: UserProfile[] = [];
      querySnapshot.forEach((doc) => {
        admins.push(doc.data() as UserProfile);
      });
      setPendingAdmins(admins);
    } catch (error) {
      console.error("Error fetching pending admins:", error);
    } finally {
      setIsLoadingAdmins(false);
    }
  };

  const handleApproveAdmin = async (adminUid: string) => {
    try {
      const adminRef = doc(db, 'users', adminUid);
      await updateDoc(adminRef, { isApproved: true });
      setPendingAdmins(prev => prev.filter(a => a.uid !== adminUid));
    } catch (error) {
      console.error("Error approving admin:", error);
    }
  };

  const handleRejectAdmin = async (adminUid: string) => {
    // For now, just remove from list or we could delete the user doc
    // Deleting the auth user requires admin SDK, so we just set a flag or leave it
    try {
      const adminRef = doc(db, 'users', adminUid);
      await updateDoc(adminRef, { isApproved: null }); // Mark as rejected
      setPendingAdmins(prev => prev.filter(a => a.uid !== adminUid));
    } catch (error) {
      console.error("Error rejecting admin:", error);
    }
  };

  const handleAddDoctor = () => {
    if (!newDoctor.name || !newDoctor.specialization) return;
    const doctor: DoctorInfo = {
      id: crypto.randomUUID(),
      name: newDoctor.name,
      specialization: newDoctor.specialization,
      qualifications: newDoctor.qualifications || '',
      position: newDoctor.position || ''
    };
    setFormData({
      ...formData,
      doctors: [...(formData.doctors || []), doctor]
    });
    setNewDoctor({ name: '', specialization: '', qualifications: '', position: '' });
  };

  const handleRemoveDoctor = (id: string) => {
    setFormData({
      ...formData,
      doctors: (formData.doctors || []).filter(d => d.id !== id)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage(null);

    try {
      const userRef = doc(db, 'users', userProfile.uid);
      await updateDoc(userRef, { ...formData });
      onUpdate(formData);
      setMessage({ type: 'success', text: 'Settings updated successfully!' });
    } catch (error) {
      console.error('Error updating settings:', error);
      setMessage({ type: 'error', text: 'Failed to update settings. Please try again.' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your professional profile, hospital information, and doctors list</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {message && (
          <div className={`p-4 rounded-xl flex items-center gap-3 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
            <p className="text-sm font-medium">{message.text}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Main User Profile Section */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-100 pb-4">
              <User size={20} className="text-emerald-500" />
              Primary User Profile
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={formData.displayName}
                    onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="Dr. Name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Contact Phone</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="Doctor's phone"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Hospital Info Section */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-100 pb-4">
              <Hospital size={20} className="text-emerald-500" />
              Hospital Information
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Hospital Name</label>
                <div className="relative">
                  <Hospital size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={formData.hospitalName || ''}
                    onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="Clinic/Hospital Name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Hospital Address</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <textarea
                    value={formData.hospitalAddress || ''}
                    onChange={(e) => setFormData({ ...formData, hospitalAddress: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all min-h-[100px]"
                    placeholder="Full address"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Hospital Phone</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    value={formData.hospitalPhone || ''}
                    onChange={(e) => setFormData({ ...formData, hospitalPhone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                    placeholder="Reception phone"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Doctors List Section */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-100 pb-4">
            <Stethoscope size={20} className="text-emerald-500" />
            Doctors for Prescription Letterhead
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Name</label>
              <input
                type="text"
                value={newDoctor.name}
                onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Dr. Name"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Qualifications</label>
              <input
                type="text"
                value={newDoctor.qualifications}
                onChange={(e) => setNewDoctor({ ...newDoctor, qualifications: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="BDS, FCPS..."
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Specialization</label>
              <input
                type="text"
                value={newDoctor.specialization}
                onChange={(e) => setNewDoctor({ ...newDoctor, specialization: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="e.g. Oral Surgeon"
              />
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={handleAddDoctor}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition-colors"
              >
                <Plus size={16} />
                Add Doctor
              </button>
            </div>
          </div>

          <div className="space-y-3 mt-6">
            {(formData.doctors || []).map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-2 rounded-lg text-emerald-500 shadow-sm">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{doc.name}</p>
                    <p className="text-xs text-slate-500">{doc.qualifications} • {doc.specialization}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveDoctor(doc.id)}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
            {(formData.doctors || []).length === 0 && (
              <p className="text-center text-slate-400 text-sm italic py-4">No additional doctors added. Only primary profile will be shown.</p>
            )}
          </div>
        </div>

        {/* Admin Management Section - Only for Super Admin */}
        {isSuperAdmin && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-100 pb-4">
              <ShieldCheck size={20} className="text-emerald-500" />
              Admin Access Requests
            </div>

            <div className="space-y-4">
              {isLoadingAdmins ? (
                <p className="text-center text-slate-400 text-sm py-4">Loading requests...</p>
              ) : pendingAdmins.length > 0 ? (
                pendingAdmins.map((admin) => (
                  <div key={admin.uid} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="bg-white p-2 rounded-lg text-blue-500 shadow-sm">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{admin.displayName}</p>
                        <p className="text-xs text-slate-500">{admin.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleApproveAdmin(admin.uid)}
                        className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors"
                        title="Approve"
                      >
                        <Check size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRejectAdmin(admin.uid)}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                        title="Reject"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-slate-400 text-sm italic py-4">No pending access requests.</p>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0"
          >
            <Save size={20} />
            {isSaving ? 'Saving Changes...' : 'Save All Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
