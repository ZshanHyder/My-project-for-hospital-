import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User as FirebaseUser } from 'firebase/auth';
import { collection, onSnapshot, query, addDoc, doc, setDoc, getDoc } from 'firebase/firestore';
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
import { Patient, Prescription, UserProfile } from './types';
import { Settings } from './components/Settings';

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [patients, setPatients] = useState<Patient[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isNewPatientModalOpen, setIsNewPatientModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Check if user profile exists, if not create one
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userDoc = await getDoc(userDocRef);
          if (!userDoc.exists()) {
            const newProfile: UserProfile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email || '',
              displayName: firebaseUser.displayName || 'Doctor',
              role: firebaseUser.email === 'zshanhyder2@gmail.com' ? 'admin' : 'doctor'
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

    return () => {
      patientsUnsubscribe();
      prescriptionsUnsubscribe();
    };
  }, [user, isAuthReady]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCurrentPage('dashboard');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleSavePrescription = async (prescriptionData: Partial<Prescription>) => {
    if (!user) return;
    try {
      const docRef = await addDoc(collection(db, 'prescriptions'), {
        ...prescriptionData,
        id: '', // Will be set by Firestore or we can update it
      });
      // Update with ID
      await setDoc(docRef, { ...prescriptionData, id: docRef.id }, { merge: true });
      setCurrentPage('dashboard');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'prescriptions');
    }
  };

  const handleSavePatient = async (patientData: Partial<Patient>) => {
    if (!user) return;
    try {
      const docRef = await addDoc(collection(db, 'patients'), {
        ...patientData,
        id: '',
      });
      await setDoc(docRef, { ...patientData, id: docRef.id }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'patients');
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
        <PrescriptionView 
          prescription={selectedPrescription} 
          onBack={() => {}} 
          userProfile={null}
        />
      </div>
    );
  }

  if (!user) {
    return <Auth onLogin={handleLogin} />;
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
        return <PrescriptionForm onSave={handleSavePrescription} />;
      case 'view-prescription':
        const patient = patients.find(p => p.id === selectedPrescription?.patientId);
        return selectedPrescription ? (
          <PrescriptionView 
            prescription={selectedPrescription} 
            onBack={() => setCurrentPage('dashboard')} 
            userProfile={userProfile}
            patientPhone={patient?.phone}
          />
        ) : null;
      case 'settings':
        return userProfile ? (
          <Settings userProfile={userProfile} onUpdate={setUserProfile} />
        ) : null;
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
            onNewPrescription={() => setCurrentPage('new-prescription')}
            onViewPrescription={(p) => {
              setSelectedPrescription(p);
              setCurrentPage('view-prescription');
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
          onClose={() => setIsNewPatientModalOpen(false)} 
          onSave={handleSavePatient}
        />
      </Layout>
    </ErrorBoundary>
  );
}
