import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User as FirebaseUser, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { collection, onSnapshot, query, addDoc, doc, setDoc, getDoc, getDocs, where } from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from './firebase';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { PrescriptionForm } from './components/PrescriptionForm';
import { PrescriptionList } from './components/PrescriptionList';
import { PrescriptionView } from './components/PrescriptionView';
import { PatientsList } from './components/PatientsList';
import { PatientView } from './components/PatientView';
import { NewPatientModal } from './components/NewPatientModal';
import { Auth } from './components/Auth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Patient, Prescription, UserProfile, Appointment } from './types';
import { Settings } from './components/Settings';
import { Support } from './components/Support';
import { ShieldCheck } from 'lucide-react';
import { PatientDashboard } from './components/PatientDashboard';

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [patients, setPatients] = useState<Patient[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [editingPrescription, setEditingPrescription] = useState<Prescription | null>(null);
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);
  const [patientAccessError, setPatientAccessError] = useState<string | null>(null);
  const [patientPrescriptions, setPatientPrescriptions] = useState<Prescription[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);
  const [patientUser, setPatientUser] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [allDoctors, setAllDoctors] = useState<UserProfile[]>([]);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const handleDemoLogin = () => {
    setIsDemoMode(true);
    // Mock user object
    const demoUser = {
      uid: 'demo-admin-id',
      email: 'demo@alkhair.com',
      displayName: 'Demo Administrator',
      emailVerified: true,
    } as FirebaseUser;

    const demoProfile: UserProfile = {
      uid: 'demo-admin-id',
      email: 'demo@alkhair.com',
      displayName: 'Demo Administrator',
      role: 'admin',
      isApproved: true
    };

    setUser(demoUser);
    setUserProfile(demoProfile);
    setIsAuthReady(true);
    setCurrentPage('dashboard');
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userDoc = await getDoc(userDocRef);
          if (!userDoc.exists()) {
            const isSuperAdmin = firebaseUser.email === 'zshanhyder2@gmail.com';
            const newProfile: UserProfile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email || '',
              displayName: firebaseUser.displayName || 'Doctor',
              role: isSuperAdmin ? 'admin' : 'doctor',
              isApproved: isSuperAdmin // Super admin is auto-approved
            };
            await setDoc(userDocRef, newProfile);
            setUserProfile(newProfile);
          } else {
            setUserProfile(userDoc.data() as UserProfile);
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        setUserProfile(null);
        // Automatically trigger demo login if no user is found (temporary skip login)
        handleDemoLogin();
      }
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user || !isAuthReady) return;

    const patientsUnsubscribe = onSnapshot(
      collection(db, 'patients'),
      (snapshot) => {
        const patientsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Patient));
        setPatients(patientsData);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'patients')
    );

    const prescriptionsUnsubscribe = onSnapshot(
      collection(db, 'prescriptions'),
      (snapshot) => {
        const prescriptionsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Prescription));
        setPrescriptions(prescriptionsData);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'prescriptions')
    );

    const doctorsUnsubscribe = onSnapshot(
      query(collection(db, 'users'), where('role', 'in', ['doctor', 'admin'])),
      (snapshot) => {
        const doctorsData = snapshot.docs.map(doc => doc.data() as UserProfile);
        setAllDoctors(doctorsData);
      }
    );

    return () => {
      patientsUnsubscribe();
      prescriptionsUnsubscribe();
      doctorsUnsubscribe();
    };
  }, [user, isAuthReady]);

  // Real-time updates for patient dashboard
  useEffect(() => {
    if (patientUser) {
      const q = query(collection(db, 'prescriptions'), where('patientId', '==', patientUser.id));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Prescription));
        setPatientPrescriptions(data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      });

      const aq = query(collection(db, 'appointments'), where('patientId', '==', patientUser.id));
      const aunsubscribe = onSnapshot(aq, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as Appointment));
        setAppointments(data);
      });

      const dq = query(collection(db, 'users'), where('role', 'in', ['doctor', 'admin']));
      const dunsubscribe = onSnapshot(dq, (snapshot) => {
        const data = snapshot.docs.map(doc => doc.data() as UserProfile);
        setAllDoctors(data);
      });

      return () => {
        unsubscribe();
        aunsubscribe();
        dunsubscribe();
      };
    }
  }, [patientUser]);

  const handleLogin = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
      setAuthError("Google login failed. Please try again.");
    }
  };

  const handleEmailLogin = async (email: string, pass: string) => {
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (error: any) {
      console.error("Email login failed:", error);
      let message = "Login failed. Please check your credentials.";
      
      if (error.code === 'auth/operation-not-allowed') {
        message = "Email/Password login is disabled in Firebase Console. Please enable it in Authentication > Sign-in method.";
      } else if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        message = "Invalid email or password. Please try again.";
      } else if (error.code === 'auth/too-many-requests') {
        message = "Too many failed attempts. Please try again later.";
      }
      
      setAuthError(message);
    }
  };

  const handleEmailSignup = async (email: string, pass: string, name: string) => {
    setAuthError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      const firebaseUser = userCredential.user;
      
      const userDocRef = doc(db, 'users', firebaseUser.uid);
      const newProfile: UserProfile = {
        uid: firebaseUser.uid,
        email: firebaseUser.email || '',
        displayName: name,
        role: 'doctor',
        isApproved: email === 'zshanhyder2@gmail.com' // Auto-approve super admin
      };
      await setDoc(userDocRef, newProfile);
      setUserProfile(newProfile);
    } catch (error: any) {
      console.error("Signup failed:", error);
      let message = "Signup failed. Please try again.";
      
      if (error.code === 'auth/email-already-in-use') {
        message = "This email is already registered. Please go to the Login tab instead.";
      } else if (error.code === 'auth/operation-not-allowed') {
        message = "Email/Password signup is disabled in Firebase Console. Please enable it in Authentication > Sign-in method.";
      } else if (error.code === 'auth/weak-password') {
        message = "Password is too weak. Please use at least 6 characters.";
      }
      
      setAuthError(message);
    }
  };

  const handleLogout = async () => {
    if (isDemoMode) {
      setIsDemoMode(false);
      setUser(null);
      setUserProfile(null);
      setPatientUser(null);
      setCurrentPage('dashboard');
      return;
    }
    try {
      await signOut(auth);
      setUser(null);
      setUserProfile(null);
      setPatientUser(null);
      setCurrentPage('dashboard');
      setSelectedPrescription(null);
      setPatientPrescriptions([]);
      setAuthError(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handlePatientAccess = async (id: string, password?: string) => {
    setPatientAccessError(null);
    try {
      // 1. Try fetching as prescription ID first (Ticket)
      const prescriptionRef = doc(db, 'prescriptions', id);
      const prescriptionSnap = await getDoc(prescriptionRef);
      
      if (prescriptionSnap.exists()) {
        const p = { id: prescriptionSnap.id, ...prescriptionSnap.data() } as Prescription;
        setSelectedPrescription(p);
        setPatientPrescriptions([p]);
        setCurrentPage('view-prescription-public');
        return;
      }

      // 2. Try fetching prescriptions for this patient ID
      const q = query(collection(db, 'patients'), where('id', '==', id));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const patientData = querySnapshot.docs[0].data() as Patient;
        
        if (password) {
          if (patientData.isRegistered && patientData.password === password) {
            setPatientUser(patientData);
            setCurrentPage('patient-dashboard');
          } else if (!patientData.isRegistered) {
            setPatientAccessError("This ID is not registered yet. Please use the Register tab.");
          } else {
            setPatientAccessError("Invalid password for this Patient ID.");
          }
        } else {
          const pData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Prescription));
          setPatientPrescriptions(pData);
          if (pData.length === 1) {
            setSelectedPrescription(pData[0]);
            setCurrentPage('view-prescription-public');
          } else {
            setCurrentPage('patient-prescriptions-list');
          }
        }
        return;
      }

      setPatientAccessError("Invalid Ticket or ID Number. Please check and try again.");
    } catch (error) {
      console.error("Patient access error:", error);
      setPatientAccessError("An error occurred while accessing your records.");
    }
  };

  const handlePatientRegister = async (id: string, password: string) => {
    setPatientAccessError(null);
    try {
      const q = query(collection(db, 'patients'), where('id', '==', id));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const patientDoc = querySnapshot.docs[0];
        const patientData = patientDoc.data() as Patient;
        
        if (patientData.isRegistered) {
          setPatientAccessError("This ID is already registered. Please login.");
          return;
        }

        const updatedPatient = {
          ...patientData,
          password,
          isRegistered: true
        };
        
        await setDoc(doc(db, 'patients', patientDoc.id), updatedPatient);
        setPatientUser(updatedPatient);
        setCurrentPage('patient-dashboard');
      } else {
        setPatientAccessError("Invalid Patient ID. Please check your card.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      setPatientAccessError("Failed to register. Please try again.");
    }
  };

  const handleSavePatient = async (patientData: Partial<Patient>) => {
    if (!user) return;
    try {
      if (editingPatient) {
        await setDoc(doc(db, 'patients', editingPatient.id), {
          ...editingPatient,
          ...patientData,
        }, { merge: true });
        setEditingPatient(null);
      } else {
        const docRef = await addDoc(collection(db, 'patients'), {
          ...patientData,
          id: '',
        });
        await setDoc(docRef, { ...patientData, id: docRef.id }, { merge: true });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'patients');
    }
  };

  const handleSavePrescription = async (prescriptionData: Partial<Prescription>) => {
    if (!user) return;
    try {
      if (editingPrescription) {
        await setDoc(doc(db, 'prescriptions', editingPrescription.id), {
          ...editingPrescription,
          ...prescriptionData,
        }, { merge: true });
        setEditingPrescription(null);
        setCurrentPage('dashboard');
      } else {
        const docRef = await addDoc(collection(db, 'prescriptions'), {
          ...prescriptionData,
          id: '', // Will be set by Firestore or we can update it
        });
        // Update with ID
        await setDoc(docRef, { ...prescriptionData, id: docRef.id }, { merge: true });
        setCurrentPage('dashboard');
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'prescriptions');
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const view = params.get('view');
    const id = params.get('id');

    if (view === 'prescription' && id) {
      const fetchPrescription = async () => {
        const docRef = doc(db, 'prescriptions', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setSelectedPrescription({ id: docSnap.id, ...docSnap.data() } as Prescription);
          setCurrentPage('view-prescription-public');
        }
      };
      fetchPrescription();
    }
  }, []);

  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  if (currentPage === 'view-prescription-public' && selectedPrescription) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center">
          <button 
            onClick={() => {
              if (patientPrescriptions.length > 1) {
                setCurrentPage('patient-prescriptions-list');
              } else {
                setCurrentPage('dashboard');
                setSelectedPrescription(null);
              }
            }}
            className="text-slate-600 hover:text-slate-900 font-bold flex items-center gap-2"
          >
            ← Back
          </button>
          <button 
            onClick={() => {
              setCurrentPage('dashboard');
              setSelectedPrescription(null);
              setPatientPrescriptions([]);
            }}
            className="text-slate-600 hover:text-slate-900 font-bold"
          >
            Exit Portal
          </button>
        </div>
        <PrescriptionView 
          prescription={selectedPrescription} 
          onBack={() => {}} 
          userProfile={null}
        />
      </div>
    );
  }

  if (currentPage === 'patient-prescriptions-list' && patientPrescriptions.length > 0) {
    return (
      <div className="min-h-screen bg-slate-900 p-6 flex items-center justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Your Prescriptions</h2>
            <button 
              onClick={() => {
                setCurrentPage('dashboard');
                setPatientPrescriptions([]);
              }}
              className="text-slate-500 hover:text-slate-900 font-bold"
            >
              Exit
            </button>
          </div>
          <div className="space-y-4">
            {patientPrescriptions.map(p => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedPrescription(p);
                  setCurrentPage('view-prescription-public');
                }}
                className="w-full p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-100 flex justify-between items-center transition-all"
              >
                <div className="text-left">
                  <p className="font-bold text-slate-900">Diagnosis: {p.diagnosis.join(', ')}</p>
                  <p className="text-xs text-slate-500">Date: {new Date(p.date).toLocaleDateString()}</p>
                </div>
                <div className="text-emerald-500 font-bold text-sm">View →</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user && !patientUser) {
    return (
      <div className="space-y-4">
        {(patientAccessError || authError) && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-red-500 text-white px-6 py-3 rounded-full shadow-xl font-bold animate-bounce">
            {patientAccessError || authError}
          </div>
        )}
        <Auth 
          onLogin={handleLogin} 
          onEmailLogin={handleEmailLogin}
          onEmailSignup={handleEmailSignup}
          onPatientAccess={handlePatientAccess} 
          onPatientRegister={handlePatientRegister}
          onDemoLogin={handleDemoLogin}
        />
      </div>
    );
  }

  if (patientUser) {
    return (
      <PatientDashboard 
        patient={patientUser}
        prescriptions={patientPrescriptions}
        appointments={appointments}
        doctors={allDoctors}
        onLogout={handleLogout}
      />
    );
  }

  if (userProfile && !userProfile.isApproved) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 text-center space-y-6">
          <div className="bg-amber-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto text-amber-600">
            <ShieldCheck size={40} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Approval Pending</h2>
          <p className="text-slate-500">Your account has been created successfully, but it requires approval from the administrator before you can access the portal.</p>
          <div className="pt-4">
            <button 
              onClick={handleLogout}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard 
            prescriptions={prescriptions} 
            onNewPrescription={() => setCurrentPage('new-prescription')}
            onViewPrescription={(p) => {
              setSelectedPrescription(p);
              setCurrentPage('view-prescription');
            }}
            userProfile={userProfile}
          />
        );
      case 'new-prescription':
        return (
          <PrescriptionForm 
            onSave={handleSavePrescription} 
            initialData={editingPrescription || undefined}
            onCancel={() => {
              setEditingPrescription(null);
              setCurrentPage('dashboard');
            }}
          />
        );
      case 'view-prescription':
        const patient = patients.find(p => p.id === selectedPrescription?.patientId);
        return selectedPrescription ? (
          <PrescriptionView 
            prescription={selectedPrescription} 
            onBack={() => setCurrentPage('dashboard')} 
            userProfile={userProfile}
            patientPhone={patient?.phone}
            onEdit={() => {
              setEditingPrescription(selectedPrescription);
              setCurrentPage('new-prescription');
            }}
          />
        ) : null;
      case 'settings':
        return userProfile ? (
          <Settings userProfile={userProfile} onUpdate={setUserProfile} />
        ) : null;
      case 'support':
        return <Support />;
      case 'patients':
        return (
          <PatientsList 
            patients={patients} 
            onNewPatient={() => setIsNewPatientModalOpen(true)}
            onViewPatient={(p) => {
              setSelectedPatient(p);
              setCurrentPage('view-patient');
            }}
          />
        );
      case 'view-patient':
        return selectedPatient ? (
          <PatientView 
            patient={selectedPatient}
            prescriptions={prescriptions}
            onBack={() => setCurrentPage('patients')}
            onNewPrescription={() => {
              setEditingPrescription(null);
              setCurrentPage('new-prescription');
            }}
            onViewPrescription={(p) => {
              setSelectedPrescription(p);
              setCurrentPage('view-prescription');
            }}
            onEdit={() => {
              setEditingPatient(selectedPatient);
              setIsNewPatientModalOpen(true);
            }}
          />
        ) : null;
      default:
        return <Dashboard prescriptions={prescriptions} onNewPrescription={() => setCurrentPage('new-prescription')} onViewPrescription={() => {}} />;
    }
  };

  return (
    <ErrorBoundary>
      <Layout onNavigate={setCurrentPage} onLogout={handleLogout} currentPage={currentPage}>
        {renderPage()}
        <NewPatientModal 
          isOpen={isNewPatientModalOpen} 
          onClose={() => {
            setIsNewPatientModalOpen(false);
            setEditingPatient(null);
          }} 
          onSave={handleSavePatient}
          initialData={editingPatient || undefined}
        />
      </Layout>
    </ErrorBoundary>
  );
}
