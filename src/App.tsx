import React, { useState, useEffect } from 'react';
import { UserAccount, Announcement } from './types';
import { Language } from './translations';
import { fetchAnnouncements, signOutUser, auth, getUserFromFirestore } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/HomeScreen';
import { ServicesOverview } from './components/ServicesOverview';
import { BirthCertificateForm } from './components/BirthCertificateForm';
import { DeathCertificateForm } from './components/DeathCertificateForm';
import { TrackingDashboard } from './components/TrackingDashboard';
import { AuthGateway } from './components/AuthGateway';
import { AuthModal } from './components/AuthModal';
import { RegisterModal } from './components/RegisterModal';
import { StaffAdminDashboard } from './components/StaffAdminDashboard';
import { HelpSupportModal } from './components/HelpSupportModal';
import { AnnouncementsModal } from './components/AnnouncementsModal';
import { FooterInfoModal } from './components/FooterInfoModal';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [trackingIdToView, setTrackingIdToView] = useState<string>('GP-2023-492');
  const [lang, setLang] = useState<Language>('mr');
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem('gp_current_user');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return null;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authRoleTarget, setAuthRoleTarget] = useState<'citizen' | 'staff' | 'admin'>('citizen');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showAnnouncementsModal, setShowAnnouncementsModal] = useState(false);
  const [footerModalType, setFooterModalType] = useState<'charter' | 'contact' | 'hours' | 'privacy' | 'terms' | null>(null);

  useEffect(() => {
    loadAnnouncements();
    
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
        if (fbUser && !currentUser) {
          const profile = await getUserFromFirestore(fbUser.uid);
          if (profile) {
            setCurrentUser(profile);
            localStorage.setItem('gp_current_user', JSON.stringify(profile));
          } else {
            const fallback: UserAccount = {
              id: fbUser.uid,
              uid: fbUser.uid,
              fullName: fbUser.displayName || 'Gram Panchayat Resident',
              email: fbUser.email || '',
              role: 'citizen',
              photoURL: fbUser.photoURL || undefined,
              provider: 'google',
              village: 'Gram Panchayat Resident'
            };
            setCurrentUser(fallback);
            localStorage.setItem('gp_current_user', JSON.stringify(fallback));
          }
        }
      });
      return () => unsubscribe();
    }
  }, []);

  const loadAnnouncements = async () => {
    try {
      const data = await fetchAnnouncements();
      setAnnouncements(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('gp_current_user', JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
    if (user.role === 'admin' || user.role === 'staff') {
      setCurrentView('portal-dashboard');
    } else {
      setCurrentView('track');
    }
  };

  const handleLogout = async () => {
    setCurrentUser(null);
    await signOutUser();
    setCurrentView('home');
  };

  const handleTrackSubmit = (id: string) => {
    setTrackingIdToView(id);
    setCurrentView('track');
  };

  const handleNavigate = (view: string) => {
    if (view === 'help') {
      setShowHelpModal(true);
      return;
    }
    if (view === 'announcements') {
      setShowAnnouncementsModal(true);
      return;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
<<<<<<< HEAD
    <div className="app-shell flex flex-col min-h-screen text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-900">
      {/* 1. Premium government portal header */}
=======
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900">
      {/* 1. Clean Blue & White Portal Header */}
>>>>>>> 73f457a80475af4a153598820cc5e6c588a44948
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        lang={lang}
        onSelectLang={(newLang) => setLang(newLang)}
        currentUser={currentUser}
        onOpenAuth={(role) => {
          setAuthRoleTarget(role || 'citizen');
          setShowAuthModal(true);
        }}
        onLogout={handleLogout}
      />

      {/* 2. Main Dynamic View */}
      <main className="flex-1 flex flex-col">
        {currentView === 'home' && (
          <HomeScreen
            lang={lang}
            announcements={announcements}
            onNavigate={handleNavigate}
            onTrackIdSubmit={handleTrackSubmit}
            onOpenAnnouncementsModal={() => setShowAnnouncementsModal(true)}
            onOpenHelpModal={() => setShowHelpModal(true)}
          />
        )}

        {currentView === 'services' && (
          <ServicesOverview
            lang={lang}
            onSelectService={(service) => handleNavigate(service)}
            onOpenHelp={() => setShowHelpModal(true)}
          />
        )}

        {currentView === 'birth' && (
          <BirthCertificateForm
            lang={lang}
            currentUser={currentUser}
            onOpenAuth={() => {
              setAuthRoleTarget('citizen');
              setShowAuthModal(true);
            }}
            onBack={() => handleNavigate('services')}
            onSubmitted={(newId) => {
              setTrackingIdToView(newId);
              handleNavigate('track');
            }}
          />
        )}

        {currentView === 'death' && (
          <DeathCertificateForm
            lang={lang}
            currentUser={currentUser}
            onOpenAuth={() => {
              setAuthRoleTarget('citizen');
              setShowAuthModal(true);
            }}
            onBack={() => handleNavigate('services')}
            onSubmitted={(newId) => {
              setTrackingIdToView(newId);
              handleNavigate('track');
            }}
          />
        )}

        {currentView === 'track' && (
          <TrackingDashboard
            lang={lang}
            initialTrackingId={trackingIdToView}
            onNavigate={(v) => handleNavigate(v)}
            onOpenHelpModal={() => setShowHelpModal(true)}
          />
        )}

        {currentView === 'gateway' && (
          <AuthGateway
            onSelectRole={(role) => {
              setAuthRoleTarget(role);
              setShowAuthModal(true);
            }}
            onBack={() => handleNavigate('home')}
            onGoogleSuccess={handleLoginSuccess}
          />
        )}

        {currentView === 'portal-dashboard' && currentUser && (
          <StaffAdminDashboard
            currentUser={currentUser}
            onNavigate={(v) => handleNavigate(v)}
          />
        )}
      </main>

      {/* 3. Footer */}
      <Footer
        lang={lang}
        onOpenModal={(type) => setFooterModalType(type)}
      />

      {/* Modals & Dialogs */}
      {showAuthModal && (
        <AuthModal
          initialRole={authRoleTarget}
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={handleLoginSuccess}
          onSwitchToRegister={() => {
            setShowAuthModal(false);
            setShowRegisterModal(true);
          }}
        />
      )}

      {showRegisterModal && (
        <RegisterModal
          onClose={() => setShowRegisterModal(false)}
          onRegisterSuccess={(newUser) => {
            handleLoginSuccess(newUser);
          }}
          onSwitchToLogin={() => {
            setShowRegisterModal(false);
            setShowAuthModal(true);
          }}
        />
      )}

      {showHelpModal && (
        <HelpSupportModal
          lang={lang}
          onClose={() => setShowHelpModal(false)}
        />
      )}

      {showAnnouncementsModal && (
        <AnnouncementsModal
          announcements={announcements}
          onClose={() => setShowAnnouncementsModal(false)}
        />
      )}

      {footerModalType && (
        <FooterInfoModal
          type={footerModalType}
          onClose={() => setFooterModalType(null)}
        />
      )}
    </div>
  );
}
