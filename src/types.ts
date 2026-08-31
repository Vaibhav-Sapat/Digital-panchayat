export type ServiceType = 'birth' | 'death' | 'grievance';

export type ApplicationStatus = 
  | 'submitted' 
  | 'verification' 
  | 'processing' 
  | 'ready' 
  | 'approved' 
  | 'rejected';

export type UserRole = 'citizen' | 'staff' | 'admin';

export interface TimelineEvent {
  id: string;
  title: string;
  timestamp: string;
  description: string;
  status: 'completed' | 'current' | 'pending';
  officerNote?: string;
}

export interface BirthApplicationData {
  // Step 1: Informant
  informantFirstName: string;
  informantLastName: string;
  relationToChild: 'father' | 'mother' | 'other' | '';
  mobileNumber: string;
  emailAddress?: string;
  
  // Step 2: Birth Details
  childFirstName: string;
  childLastName: string;
  gender: 'male' | 'female' | 'other' | '';
  dateOfBirth: string;
  timeOfBirth?: string;
  placeOfBirth: 'hospital' | 'home' | 'other';
  hospitalName?: string;
  villageName: string;
  district: string;
  state: string;

  // Step 3: Parents & Docs
  fatherFullName: string;
  fatherAadhar: string;
  motherFullName: string;
  motherAadhar: string;
  permanentAddress: string;
  
  // Uploaded doc file names / metadata
  birthProofFileName?: string;
  fatherAadharFileName?: string;
  motherAadharFileName?: string;
}

export interface DeathApplicationData {
  // Step 1: Deceased Details
  deceasedFirstName: string;
  deceasedLastName: string;
  gender: 'male' | 'female' | 'other' | '';
  dateOfBirth?: string;
  dateOfDeath: string;
  ageAtDeath?: string;
  causeOfDeath?: string;

  // Step 2: Place of Death
  placeOfDeath: 'hospital' | 'residence' | 'other';
  hospitalOrAddress: string;
  villageName: string;
  district: string;
  state: string;

  // Step 3: Informant Details
  informantFullName: string;
  relationToDeceased: string;
  informantMobile: string;
  informantAadhar: string;
  informantAddress: string;

  // Step 4: Documents
  medicalCertFileName?: string;
  cremationReceiptFileName?: string;
  deceasedIdFileName?: string;
  informantIdFileName?: string;
}

export interface ApplicationRecord {
  id: string; // e.g. "GP-2023-492" or "GP-2024-XXXX"
  serviceType: ServiceType;
  title: string;
  applicantName: string;
  applicantContact: string;
  applicantId?: string;
  applicantEmail?: string;
  village: string;
  submittedAt: string;
  updatedAt: string;
  status: ApplicationStatus;
  timeline: TimelineEvent[];
  data: BirthApplicationData | DeathApplicationData;
  certificateNumber?: string;
  approvedBy?: string;
  approvalDate?: string;
  remarks?: string;
  
  // Fields for official certificate manually prepared & uploaded by Gram Panchayat
  uploadedCertificateUrl?: string; // Base64 data URL or document reference
  uploadedCertificateFileName?: string;
  uploadedCertificateDate?: string;
  uploadedCertificateOfficer?: string;
  uploadedCertificateNote?: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: 'meeting' | 'scheme' | 'notice' | 'urgent';
  content?: string;
  isImportant?: boolean;
}

export interface UserAccount {
  id: string;
  uid?: string;
  fullName: string;
  aadharNumber?: string;
  mobileNumber?: string;
  email: string;
  role: UserRole;
  designation?: string;
  village?: string;
  photoURL?: string;
  provider?: 'google' | 'password' | 'phone' | 'portal';
  createdAt?: string;
}
