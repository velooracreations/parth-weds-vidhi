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
import { CinematicDirector } from './components/CinematicDirector';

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

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Cinema Title 3D Focus Pull across Section Headlines
      const titles = gsap.utils.toArray<HTMLElement>('main > section:not(#home) h2');
      titles.forEach((h2) => {
        gsap.fromTo(
          h2,
          {
            scale: 1.18,
            rotateX: -26,
            y: 34,
            opacity: 0.3,
            transformPerspective: 900,
          },
          {
            scale: 1,
            rotateX: 0,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: h2,
              start: 'top 96%',
              end: 'top 72%',
              scrub: 0.5,
            },
          }
        );
      });

      // 2. Countdown 3D Domino Dial Tiles
      const flipTiles = gsap.utils.toArray<HTMLElement>('.cinema-flip-tile');
      if (flipTiles.length > 0) {
        gsap.fromTo(
          flipTiles,
          {
            rotateX: 48,
            scale: 0.74,
            y: 64,
            opacity: 0.25,
            transformPerspective: 850,
          },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: flipTiles[0],
              start: 'top 96%',
              end: 'top 66%',
              scrub: 0.5,
            },
          }
        );
      }

      // 3. Sculpted 3D Theater Wings (Groom/Bride Arches, Venues, Bhojan Split)
      gsap.utils.toArray<HTMLElement>('.cinema-wing-left').forEach((el) => {
        gsap.fromTo(
          el,
          {
            rotateY: 32,
            rotateX: 12,
            x: -55,
            scale: 0.84,
            opacity: 0.3,
            transformPerspective: 950,
          },
          {
            rotateY: 0,
            rotateX: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 96%',
              end: 'top 66%',
              scrub: 0.5,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.cinema-wing-right').forEach((el) => {
        gsap.fromTo(
          el,
          {
            rotateY: -32,
            rotateX: 12,
            x: 55,
            scale: 0.84,
            opacity: 0.3,
            transformPerspective: 950,
          },
          {
            rotateY: 0,
            rotateX: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 96%',
              end: 'top 66%',
              scrub: 0.5,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.cinema-center-crest').forEach((el) => {
        gsap.fromTo(
          el,
          {
            rotateY: 180,
            scale: 0.45,
            opacity: 0.25,
            transformPerspective: 800,
          },
          {
            rotateY: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: 'top 66%',
              scrub: 0.5,
            },
          }
        );
      });

      // 4. 3D Holographic Depth Rise on Envelope, Gallery Cards & Sunset Finale Crest
      gsap.utils.toArray<HTMLElement>('.cinema-3d-rise').forEach((el) => {
        const isFooterItem = Boolean(el.closest('footer'));
        gsap.fromTo(
          el,
          {
            rotateX: 26,
            scale: 0.84,
            y: 48,
            opacity: 0.3,
            transformPerspective: 950,
          },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 97%',
              end: isFooterItem ? 'bottom 98%' : 'top 70%',
              scrub: 0.5,
            },
          }
        );
      });
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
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
      <CinematicDirector active={introDone && !isAdminRoute} />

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
    <WeddingDataProvider>
      <AppRoutes />
    </WeddingDataProvider>
  );
}
