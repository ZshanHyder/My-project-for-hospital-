export interface Patient {
  id: string;
  name: string;
  age: string;
  gender?: 'Male' | 'Female' | 'Other';
  phone?: string;
  createdAt: string;
  password?: string; // For patient login
  isRegistered?: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface Medication {
  name: string;
  dosage: string; // e.g., 1+0+1
  duration: string; // e.g., 3 days
  instructions?: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: string;
  date: string;
  diagnosis: string[];
  treatment: string[];
  medications: Medication[];
  advice?: string;
  notes?: string; // Internal consultation notes
  nextVisit?: string;
  createdAt: string;
}

export interface DoctorInfo {
  id: string;
  name: string;
  specialization: string;
  qualifications: string;
  position?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'doctor' | 'staff';
  specialization?: string;
  phone?: string;
  hospitalName?: string;
  hospitalAddress?: string;
  hospitalPhone?: string;
  doctors?: DoctorInfo[];
  isApproved?: boolean;
}
