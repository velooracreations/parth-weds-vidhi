import { useState, useEffect, lazy, Suspense, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WeddingDataProvider } from './context/WeddingDataContext';
import { PalaceIntro } from './components/PalaceIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Countdown } from './components/Countdown';
import { OurStory } from './components/OurStory';
import { InvitationEnvelope } from './components/InvitationEnvelope';
import { WeddingTimeline } from './components/WeddingTimeline';
import { VenueSection } from './components/VenueSection';
import { FamilyInvitation } from './components/FamilyInvitation';
import { BhojanSection } from './components/BhojanSection';
import { GallerySection } from './components/GallerySection';
import { RSVPSection } from './components/RSVPSection';
import { WhatsAppShare } from './components/WhatsAppShare';
import { MusicController } from './components/MusicController';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

function AppRoutes() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.pathname === '/admin' || window.location.hash === '#/admin';
  });

  const [introReplayCount, setIntroReplayCount] = useState(0);

  const mainRef = useRef<HTMLElement>(null);

  const [introDone, setIntroDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.pathname === '/admin' || window.location.hash === '#/admin';
  });

  useEffect(() => {
    if (!introDone || isAdminRoute || !mainRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('main > section:not(#home)');
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, mainRef);
    return () => ctx.revert();
  }, [introDone, isAdminRoute]);

  useEffect(() => {
    const onPopState = () => {
      const admin = window.location.pathname === '/admin' || window.location.hash === '#/admin';
      setIsAdminRoute(admin);
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  const navigateAdmin = (open: boolean) => {
    if (open) {
      window.history.pushState({}, '', '/admin');
      setIsAdminRoute(true);
      window.scrollTo({ top: 0 });
    } else {
      window.history.pushState({}, '', '/');
      setIsAdminRoute(false);
      window.scrollTo({ top: 0 });
    }
  };

  const handleReplayIntro = () => {
    try {
      sessionStorage.removeItem('pv_royal_intro_done');
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0 });
    setIntroReplayCount((c) => c + 1);
    setIntroDone(false);
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FFF9EF] flex items-center justify-center font-display text-xs uppercase tracking-[0.25em] text-[#641E32]">
            Loading Admin Portal...
          </div>
        }
      >
        <AdminDashboard onBackToSite={() => navigateAdmin(false)} />
      </Suspense>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#FFF9EF] text-[#49302D] overflow-x-hidden">
      <ScrollProgress />

      {!introDone && (
        <PalaceIntro key={`intro-${introReplayCount}`} onComplete={() => setIntroDone(true)} />
      )}

      <Navbar />
      <MusicController />

      <main ref={mainRef}>
        <HeroSection />
        <Countdown />
        <OurStory />
        <InvitationEnvelope />
        <WeddingTimeline />
        <VenueSection />
        <FamilyInvitation />
        <BhojanSection />
        <GallerySection />
        <RSVPSection />
        <WhatsAppShare />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
}

export default function App() {
  return (
    <WeddingDataProvider>
      <AppRoutes />
    </WeddingDataProvider>
  );
}
