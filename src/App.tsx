import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { SiteProvider, useSite } from './context/SiteContext';
import { scrollToId } from './lib/scroll';
import { ScrollProgress } from './components/common/ScrollProgress';
import { WhatsAppFab } from './components/common/WhatsAppFab';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { ServiceDrawer } from './components/sections/ServiceDrawer';
import { WhyUs } from './components/sections/WhyUs';
import { Process } from './components/sections/Process';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';

/** In-page links scroll with the design's eased glide instead of jumping. */
function useSmoothAnchors() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href')!.slice(1);
      if (!id) return;
      e.preventDefault();
      scrollToId(id);
      // The skip link should move keyboard focus too, not just the scroll position.
      if (id === 'main') document.getElementById('main')?.focus({ preventScroll: true });
      history.replaceState(null, '', id === 'hero' ? location.pathname : `#${id}`);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

function Page() {
  const { drawer } = useSite();
  useSmoothAnchors();

  return (
    <>
      {/* Everything behind the service drawer goes inert while it's open. */}
      <div className="hv" inert={drawer !== null}>
        <div className="margin-rule" aria-hidden="true" />
        <ScrollProgress />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="page" tabIndex={-1}>
          <Hero />
          <About />
          <Services />
          <WhyUs />
          <Process />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFab />
      </div>
      <ServiceDrawer />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider>
        <Page />
      </SiteProvider>
    </MotionConfig>
  );
}
