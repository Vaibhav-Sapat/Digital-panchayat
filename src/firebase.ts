import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  Firestore,
  where,
  query
} from 'firebase/firestore';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
  Auth
} from 'firebase/auth';
import firebaseConfig from '../firebase-applet-config.json';
import { ApplicationRecord, Announcement, UserAccount, ApplicationStatus } from './types';

// Initial default sample data matching the design mockups
export const DEFAULT_APPLICATIONS: ApplicationRecord[] = [
  {
    id: 'GP-2023-492',
    serviceType: 'birth',
    title: 'Birth Certificate Application',
    applicantName: 'Rajesh Kumar',
    applicantContact: '+91 ******4321',
    village: 'Pipliya Mandi',
    submittedAt: 'October 12, 2023',
    updatedAt: 'October 14, 2023',
    status: 'processing',
    timeline: [
      {
        id: '1',
        title: 'Application Submitted',
        timestamp: 'Oct 12, 2023 • 10:30 AM',
        description: 'Application successfully received by the Gram Panchayat portal.',
        status: 'completed'
      },
      {
        id: '2',
        title: 'Document Verification',
        timestamp: 'Oct 14, 2023 • 02:15 PM',
        description: 'Identity and supporting documents verified by the Secretary.',
        status: 'completed'
      },
      {
        id: '3',
        title: 'Processing',
        timestamp: 'Currently Active',
        description: 'Application is under review by the Sarpanch for final approval.',
        status: 'current'
      },
      {
        id: '4',
        title: 'Ready for Collection',
        timestamp: 'Pending',
        description: 'Certificate will be available for download or physical collection.',
        status: 'pending'
      }
    ],
    data: {
      informantFirstName: 'Rajesh',
      informantLastName: 'Kumar',
      relationToChild: 'father',
      mobileNumber: '9876544321',
      emailAddress: 'rajesh.kumar@example.com',
      childFirstName: 'Aarav',
      childLastName: 'Kumar',
      gender: 'male',
      dateOfBirth: '2023-10-08',
      timeOfBirth: '08:45 AM',
      placeOfBirth: 'hospital',
      hospitalName: 'Community Health Centre, Pipliya',
      villageName: 'Pipliya Mandi',
      district: 'Mandsaur',
      state: 'Madhya Pradesh',
      fatherFullName: 'Rajesh Kumar',
      fatherAadhar: 'XXXX-XXXX-4321',
      motherFullName: 'Sunita Devi',
      motherAadhar: 'XXXX-XXXX-8899',
      permanentAddress: 'House 42, Ward No. 3, Pipliya Mandi',
      birthProofFileName: 'hospital_discharge_summary.pdf',
      fatherAadharFileName: 'father_aadhar.pdf',
      motherAadharFileName: 'mother_aadhar.pdf'
    },
    certificateNumber: 'GP-BC-2023-00941'
  },
  {
    id: 'GP-2024-108',
    serviceType: 'death',
    title: 'Death Certificate Application',
    applicantName: 'Vikram Singh',
    applicantContact: '+91 ******7890',
    village: 'Pindwara',
    submittedAt: 'January 15, 2024',
    updatedAt: 'January 18, 2024',
    status: 'approved',
    timeline: [
      {
        id: '1',
        title: 'Application Submitted',
        timestamp: 'Jan 15, 2024 • 11:00 AM',
        description: 'Application received online.',
        status: 'completed'
      },
      {
        id: '2',
        title: 'Document Verification',
        timestamp: 'Jan 16, 2024 • 03:30 PM',
        description: 'Medical certificate and crematorium slip verified.',
        status: 'completed'
      },
      {
        id: '3',
        title: 'Processing',
        timestamp: 'Jan 17, 2024 • 04:00 PM',
        description: 'Approved by Panchayat Secretary.',
        status: 'completed'
      },
      {
        id: '4',
        title: 'Ready for Collection',
        timestamp: 'Jan 18, 2024 • 09:30 AM',
        description: 'Official digital certificate generated and available for download.',
        status: 'completed'
      }
    ],
    data: {
      deceasedFirstName: 'Harish',
      deceasedLastName: 'Singh',
      gender: 'male',
      dateOfBirth: '1952-04-12',
      dateOfDeath: '2024-01-10',
      ageAtDeath: '71',
      causeOfDeath: 'Natural / Age related',
      placeOfDeath: 'residence',
      hospitalOrAddress: 'Near Shiv Mandir, Main Road, Pindwara',
      villageName: 'Pindwara',
      district: 'Sirohi',
      state: 'Rajasthan',
      informantFullName: 'Vikram Singh',
      relationToDeceased: 'Son',
      informantMobile: '9876547890',
      informantAadhar: 'XXXX-XXXX-7890',
      informantAddress: 'Pindwara, Sirohi'
    },
    certificateNumber: 'GP-DC-2024-00108',
    approvedBy: 'Sarpanch Ramesh Patel',
    approvalDate: 'January 18, 2024'
  }
];

export const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Gram Sabha Meeting Scheduled for next week.',
    date: 'Oct 24, 2024',
    category: 'meeting',
    content: 'All village residents are cordially invited to attend the quarterly Gram Sabha meeting to discuss road repair works, water distribution, and agricultural subsidies.',
    isImportant: true
  },
  {
    id: 'ann-2',
    title: 'New guidelines for housing scheme applications released.',
    date: 'Oct 20, 2024',
    category: 'scheme',
    content: 'Eligible families under Pradhan Mantri Awas Yojana can submit their updated document proofs at the Gram Panchayat office before the end of the month.',
    isImportant: false
  },
  {
    id: 'ann-3',
    title: 'Property tax payment deadline extended to Nov 30.',
    date: 'Oct 15, 2024',
    category: 'notice',
    content: 'Citizens are notified that the last date for submitting local property and sanitation cess without penalty has been extended to November 30.',
    isImportant: false
  }
];

let db: Firestore | null = null;
let auth: Auth | null = null;

try {
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  if (firebaseConfig.firestoreDatabaseId) {
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
  } else {
    db = getFirestore(app);
  }
  auth = getAuth(app);
} catch (err) {
  console.warn('Firebase initialization notice:', err);
}

const STORAGE_KEY_APPS = 'gp_applications_v1';
const STORAGE_KEY_ANNS = 'gp_announcements_v1';
const STORAGE_KEY_USERS = 'gp_users_v1';

function getLocalApps(): ApplicationRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_APPS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_APPLICATIONS;
}

function saveLocalApps(apps: ApplicationRecord[]) {
  try {
    localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(apps));
  } catch (e) {
    console.error(e);
  }
}

function getLocalAnns(): Announcement[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ANNS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_ANNOUNCEMENTS;
}

function saveLocalAnns(anns: Announcement[]) {
  try {
    localStorage.setItem(STORAGE_KEY_ANNS, JSON.stringify(anns));
  } catch (e) {
    console.error(e);
  }
}

function getLocalUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  return [];
}

function saveLocalUsers(users: UserAccount[]) {
  try {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  } catch (e) {
    console.error(e);
  }
}

// ---------------- USER & AUTH MANAGEMENT ----------------

export async function saveUserToFirestore(user: UserAccount): Promise<UserAccount> {
  // Update local cache
  const users = getLocalUsers();
  const existingIndex = users.findIndex(u => u.id === user.id || u.email === user.email);
  if (existingIndex >= 0) {
    users[existingIndex] = { ...users[existingIndex], ...user };
  } else {
    users.push(user);
  }
  saveLocalUsers(users);

  // Persist in Firestore users collection
  if (db) {
    try {
      const docRef = doc(db, 'users', user.id);
      await setDoc(docRef, {
        ...user,
        updatedAt: new Date().toISOString(),
        createdAt: user.createdAt || new Date().toISOString()
      }, { merge: true });
      console.log('Successfully saved user to Firestore users collection:', user.fullName, user.id);
    } catch (err) {
      console.warn('Firestore user write notice (saved in local cache):', err);
    }
  }
  return user;
}

export async function getUserFromFirestore(idOrEmail: string): Promise<UserAccount | null> {
  if (db) {
    try {
      // Direct doc lookup by ID
      const docRef = doc(db, 'users', idOrEmail);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        return snapshot.data() as UserAccount;
      }

      // Query by email
      const q = query(collection(db, 'users'), where('email', '==', idOrEmail.toLowerCase()));
      const qSnap = await getDocs(q);
      if (!qSnap.empty) {
        return qSnap.docs[0].data() as UserAccount;
      }
    } catch (err) {
      console.warn('Firestore user fetch notice:', err);
    }
  }

  const localUsers = getLocalUsers();
  return localUsers.find(u => u.id === idOrEmail || u.email.toLowerCase() === idOrEmail.toLowerCase()) || null;
}

export async function fetchAllRegisteredUsers(): Promise<UserAccount[]> {
  if (!db) return getLocalUsers();
  try {
    const coll = collection(db, 'users');
    const snapshot = await getDocs(coll);
    const users: UserAccount[] = [];
    snapshot.forEach(d => {
      users.push(d.data() as UserAccount);
    });
    if (users.length > 0) {
      saveLocalUsers(users);
      return users;
    }
  } catch (err) {
    console.warn('Firestore fetch users notice:', err);
  }
  return getLocalUsers();
}

/**
 * Checks Firestore specifically for a user or data belonging to a named resident (e.g. Vaibhav Sapat)
 */
export async function inspectFirestoreForUser(searchTerm: string): Promise<{
  foundInUsers: boolean;
  usersMatched: UserAccount[];
  foundInApplications: boolean;
  applicationsMatched: ApplicationRecord[];
  message: string;
}> {
  const term = searchTerm.trim().toLowerCase();
  let usersMatched: UserAccount[] = [];
  let applicationsMatched: ApplicationRecord[] = [];

  if (db) {
    try {
      const usersSnap = await getDocs(collection(db, 'users'));
      usersSnap.forEach(docSnap => {
        const u = docSnap.data() as UserAccount;
        if (
          (u.fullName && u.fullName.toLowerCase().includes(term)) ||
          (u.email && u.email.toLowerCase().includes(term)) ||
          (u.mobileNumber && u.mobileNumber.includes(term))
        ) {
          usersMatched.push(u);
        }
      });

      const appsSnap = await getDocs(collection(db, 'applications'));
      appsSnap.forEach(docSnap => {
        const a = docSnap.data() as ApplicationRecord;
        if (
          (a.applicantName && a.applicantName.toLowerCase().includes(term)) ||
          (a.applicantContact && a.applicantContact.includes(term)) ||
          (a.data && JSON.stringify(a.data).toLowerCase().includes(term))
        ) {
          applicationsMatched.push(a);
        }
      });
    } catch (e) {
      console.warn('Inspection scan notice:', e);
    }
  }

  // Also check local cache
  if (usersMatched.length === 0) {
    usersMatched = getLocalUsers().filter(
      u => u.fullName.toLowerCase().includes(term) || u.email.toLowerCase().includes(term)
    );
  }
  if (applicationsMatched.length === 0) {
    applicationsMatched = getLocalApps().filter(
      a => a.applicantName.toLowerCase().includes(term) || JSON.stringify(a.data).toLowerCase().includes(term)
    );
  }

  const found = usersMatched.length > 0 || applicationsMatched.length > 0;
  return {
    foundInUsers: usersMatched.length > 0,
    usersMatched,
    foundInApplications: applicationsMatched.length > 0,
    applicationsMatched,
    message: found 
      ? `Found record(s) matching "${searchTerm}".`
      : `No data found in Firebase Firestore for "${searchTerm}".`
  };
}

/**
 * Sign In with Google via Firebase Authentication
 */
export async function signInWithGoogle(): Promise<UserAccount> {
  if (!auth) {
    throw new Error('Firebase Auth is not initialized');
  }

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({
    prompt: 'select_account'
  });

  try {
    const result = await signInWithPopup(auth, provider);
    const fbUser: FirebaseUser = result.user;

    const userAccount: UserAccount = {
      id: fbUser.uid,
      uid: fbUser.uid,
      fullName: fbUser.displayName || 'Gram Panchayat Resident',
      email: fbUser.email || '',
      role: 'citizen',
      photoURL: fbUser.photoURL || undefined,
      provider: 'google',
      village: 'Gram Panchayat Resident',
      createdAt: new Date().toISOString()
    };

    // Persist profile to Firestore
    await saveUserToFirestore(userAccount);
    return userAccount;
  } catch (err: any) {
    console.error('Google Sign In Error:', err);
    throw err;
  }
}

export async function signOutUser(): Promise<void> {
  if (auth) {
    try {
      await fbSignOut(auth);
    } catch (e) {
      console.warn('Firebase signout notice:', e);
    }
  }
  try {
    localStorage.removeItem('gp_current_user');
  } catch (e) {
    console.error(e);
  }
}

// ---------------- APPLICATIONS & ANNOUNCEMENTS ----------------

export async function fetchAllApplications(): Promise<ApplicationRecord[]> {
  if (!db) return getLocalApps();
  try {
    const coll = collection(db, 'applications');
    const snapshot = await getDocs(coll);
    if (snapshot.empty) {
      // Seed default applications to Firestore
      for (const app of DEFAULT_APPLICATIONS) {
        await setDoc(doc(db, 'applications', app.id), app);
      }
      return DEFAULT_APPLICATIONS;
    }
    const apps: ApplicationRecord[] = [];
    snapshot.forEach(d => {
      apps.push(d.data() as ApplicationRecord);
    });
    saveLocalApps(apps);
    return apps;
  } catch (err) {
    console.warn('Firestore fetch fallback to local:', err);
    return getLocalApps();
  }
}

export async function getApplicationById(id: string): Promise<ApplicationRecord | null> {
  const cleanId = id.trim().toUpperCase();
  if (db) {
    try {
      const docRef = doc(db, 'applications', cleanId);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        return snapshot.data() as ApplicationRecord;
      }
    } catch (err) {
      console.warn('Firestore single get fallback:', err);
    }
  }
  const localApps = getLocalApps();
  return localApps.find(a => a.id.toUpperCase() === cleanId) || null;
}

export async function createApplication(app: ApplicationRecord): Promise<ApplicationRecord> {
  const localApps = getLocalApps();
  const updated = [app, ...localApps.filter(a => a.id !== app.id)];
  saveLocalApps(updated);

  if (db) {
    try {
      await setDoc(doc(db, 'applications', app.id), app);
    } catch (err) {
      console.warn('Firestore create write error (saved locally):', err);
    }
  }
  return app;
}

export async function updateApplicationStatus(
  id: string, 
  status: ApplicationStatus, 
  timelineEvent?: { title: string; description: string; officerNote?: string },
  certificateUpload?: {
    certificateNumber?: string;
    uploadedCertificateUrl?: string;
    uploadedCertificateFileName?: string;
    uploadedCertificateOfficer?: string;
    uploadedCertificateDate?: string;
    uploadedCertificateNote?: string;
  }
): Promise<ApplicationRecord | null> {
  const current = await getApplicationById(id);
  if (!current) return null;

  const nowStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + 
    ' • ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  let newTimeline = [...current.timeline];
  if (timelineEvent) {
    newTimeline = newTimeline.map(t => ({
      ...t,
      status: t.status === 'current' ? 'completed' as const : t.status
    }));
    newTimeline.push({
      id: String(Date.now()),
      title: timelineEvent.title,
      timestamp: nowStr,
      description: timelineEvent.description,
      status: status === 'approved' || status === 'ready' ? 'completed' : 'current',
      officerNote: timelineEvent.officerNote
    });
  }

  const updatedRecord: ApplicationRecord = {
    ...current,
    status,
    updatedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    timeline: newTimeline,
    ...(certificateUpload?.certificateNumber ? { certificateNumber: certificateUpload.certificateNumber } : {}),
    ...(certificateUpload?.uploadedCertificateUrl ? { uploadedCertificateUrl: certificateUpload.uploadedCertificateUrl } : {}),
    ...(certificateUpload?.uploadedCertificateFileName ? { uploadedCertificateFileName: certificateUpload.uploadedCertificateFileName } : {}),
    ...(certificateUpload?.uploadedCertificateOfficer ? { 
      uploadedCertificateOfficer: certificateUpload.uploadedCertificateOfficer,
      approvedBy: certificateUpload.uploadedCertificateOfficer 
    } : {}),
    ...(certificateUpload?.uploadedCertificateDate ? { 
      uploadedCertificateDate: certificateUpload.uploadedCertificateDate,
      approvalDate: certificateUpload.uploadedCertificateDate 
    } : {}),
    ...(certificateUpload?.uploadedCertificateNote ? { uploadedCertificateNote: certificateUpload.uploadedCertificateNote } : {}),
    ...(status === 'approved' && !current.certificateNumber && !certificateUpload?.certificateNumber ? {
      certificateNumber: `GP-${current.serviceType === 'birth' ? 'BC' : 'DC'}-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
      approvedBy: 'Sarpanch & Village Development Officer',
      approvalDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    } : {})
  };

  const localApps = getLocalApps();
  const updatedList = localApps.map(a => a.id === id ? updatedRecord : a);
  saveLocalApps(updatedList);

  if (db) {
    try {
      await updateDoc(doc(db, 'applications', id), {
        status: updatedRecord.status,
        updatedAt: updatedRecord.updatedAt,
        timeline: updatedRecord.timeline,
        certificateNumber: updatedRecord.certificateNumber || '',
        approvedBy: updatedRecord.approvedBy || '',
        approvalDate: updatedRecord.approvalDate || '',
        uploadedCertificateUrl: updatedRecord.uploadedCertificateUrl || '',
        uploadedCertificateFileName: updatedRecord.uploadedCertificateFileName || '',
        uploadedCertificateOfficer: updatedRecord.uploadedCertificateOfficer || '',
        uploadedCertificateDate: updatedRecord.uploadedCertificateDate || '',
        uploadedCertificateNote: updatedRecord.uploadedCertificateNote || ''
      });
    } catch (err) {
      console.warn('Firestore update write error:', err);
    }
  }

  return updatedRecord;
}

export async function fetchAnnouncements(): Promise<Announcement[]> {
  if (!db) return getLocalAnns();
  try {
    const coll = collection(db, 'announcements');
    const snapshot = await getDocs(coll);
    if (snapshot.empty) {
      for (const ann of DEFAULT_ANNOUNCEMENTS) {
        await setDoc(doc(db, 'announcements', ann.id), ann);
      }
      return DEFAULT_ANNOUNCEMENTS;
    }
    const anns: Announcement[] = [];
    snapshot.forEach(d => anns.push(d.data() as Announcement));
    saveLocalAnns(anns);
    return anns;
  } catch (err) {
    console.warn('Firestore announcement fetch fallback:', err);
    return getLocalAnns();
  }
}

export async function createAnnouncement(ann: Announcement): Promise<Announcement> {
  const list = getLocalAnns();
  const updated = [ann, ...list];
  saveLocalAnns(updated);

  if (db) {
    try {
      await setDoc(doc(db, 'announcements', ann.id), ann);
    } catch (err) {
      console.warn('Firestore announcement write fallback:', err);
    }
  }
  return ann;
}

export { db, auth };

