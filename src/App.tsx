import { useState, useEffect, lazy, Suspense, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WeddingDataProvider } from './context/WeddingDataContext';
import { LanguageProvider } from './context/LanguageContext';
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
import {
  startSectionFootprintObserver,
  startSessionDurationTracker,
  trackFootprint,
} from './utils/footprintTracker';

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
    if (!isAdminRoute) {
      trackFootprint('page_visit');
      return startSessionDurationTracker();
    }
  }, [isAdminRoute]);

  useEffect(() => {
    if (!introDone || isAdminRoute || !mainRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const stopSectionObserver = startSectionFootprintObserver();

    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Silky 3D Cinema Title Focus-Pull across Section Headlines
      const titles = gsap.utils.toArray<HTMLElement>('main > section:not(#home) h2');
      titles.forEach((h2) => {
        gsap.fromTo(
          h2,
          {
            scale: 1.1,
            rotateX: -14,
            y: 26,
            opacity: 0,
            transformPerspective: 1000,
          },
          {
            scale: 1,
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: h2,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 2. Countdown 3D Sculpted Dial Tiles
      const flipTiles = gsap.utils.toArray<HTMLElement>('.cinema-flip-tile');
      if (flipTiles.length > 0) {
        gsap.fromTo(
          flipTiles,
          {
            rotateX: 28,
            scale: 0.86,
            y: 36,
            opacity: 0,
            transformPerspective: 950,
          },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: flipTiles[0],
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // 3. Sculpted 3D Theater Wings (Groom/Bride Arches, Venues, Bhojan Split)
      gsap.utils.toArray<HTMLElement>('.cinema-wing-left').forEach((el) => {
        gsap.fromTo(
          el,
          {
            rotateY: 18,
            rotateX: 8,
            x: -36,
            scale: 0.92,
            opacity: 0,
            transformPerspective: 1100,
          },
          {
            rotateY: 0,
            rotateX: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.cinema-wing-right').forEach((el) => {
        gsap.fromTo(
          el,
          {
            rotateY: -18,
            rotateX: 8,
            x: 36,
            scale: 0.92,
            opacity: 0,
            transformPerspective: 1100,
          },
          {
            rotateY: 0,
            rotateX: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.cinema-center-crest').forEach((el) => {
        gsap.fromTo(
          el,
          {
            rotateY: 160,
            scale: 0.65,
            opacity: 0,
            transformPerspective: 900,
          },
          {
            rotateY: 0,
            scale: 1,
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 4. 3D Depth Rise on Envelope, Gallery Cards & Sunset Finale Crest
      gsap.utils.toArray<HTMLElement>('.cinema-3d-rise').forEach((el) => {
        gsap.fromTo(
          el,
          {
            rotateX: 16,
            scale: 0.92,
            y: 36,
            opacity: 0,
            transformPerspective: 1050,
          },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true,
            },
          }
        );
      });
    });

    const refreshLater = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshLater);
    const tId = window.setTimeout(refreshLater, 450);
    return () => {
      stopSectionObserver();
      window.removeEventListener('load', refreshLater);
      window.clearTimeout(tId);
      mm.revert();
    };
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

      <main ref={mainRef} className="cinema-stage">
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
    <LanguageProvider>
      <WeddingDataProvider>
        <AppRoutes />
      </WeddingDataProvider>
    </LanguageProvider>
  );
}
