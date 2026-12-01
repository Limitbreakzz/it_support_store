import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { SHOP_CONFIG } from './data/services.js';
import { SPRING_SNAPPY } from './hooks/useMotion.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import FeedbackSection from './components/FeedbackSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import ServiceDetailModal from './components/ServiceDetailModal.jsx';
import QrModal from './components/QrModal.jsx';
import LightboxModal from './components/LightboxModal.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';

function checkShopOpen() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  return (
    SHOP_CONFIG.openDays.includes(day) &&
    hour >= SHOP_CONFIG.openHour &&
    hour < SHOP_CONFIG.closeHour
  );
}

function isEditableElement(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

export default function App() {
  const [isShopOpen, setIsShopOpen] = useState(checkShopOpen);
  const [activeService, setActiveService] = useState(null);
  const [qrOpen, setQrOpen] = useState(false);
  const [lightboxPoster, setLightboxPoster] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMsg(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
    }, 2400);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setIsShopOpen(checkShopOpen()), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const anyOpen = qrOpen || Boolean(activeService) || Boolean(lightboxPoster);
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [qrOpen, activeService, lightboxPoster]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setQrOpen(false);
        setActiveService(null);
        setLightboxPoster(null);
      } else if (
        (e.key === 'q' || e.key === 'Q') &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !isEditableElement(document.activeElement)
      ) {
        setActiveService(null);
        setLightboxPoster(null);
        setQrOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyPhone = useCallback(
    async (rawPhone) => {
      try {
        await navigator.clipboard.writeText(rawPhone);
        showToast(`คัดลอกเบอร์ ${rawPhone} แล้ว`);
      } catch {
        try {
          const textarea = document.createElement('textarea');
          textarea.value = rawPhone;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          showToast(`คัดลอกเบอร์ ${rawPhone} แล้ว`);
        } catch {
          showToast(`เบอร์ติดต่อ: ${rawPhone}`);
        }
      }
    },
    [showToast]
  );

  return (
    <MotionConfig reducedMotion="never">
      <Navbar isOpen={isShopOpen} onOpenQr={() => setQrOpen(true)} />

      <main id="main-content">
        <div id="top" />
        <Hero onOpenQr={() => setQrOpen(true)} />
        <ServicesSection onSelectService={setActiveService} />
        <FeedbackSection onOpenQr={() => setQrOpen(true)} />
        <ContactSection
          onCopyPhone={handleCopyPhone}
          onOpenLightbox={setLightboxPoster}
        />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong translate="no">{SHOP_CONFIG.name}</strong> — {SHOP_CONFIG.tagline}
          </div>
          <div className="footer-links">
            <a href="#services">ราคาบริการ</a>
            <a href="#feedback">แบบประเมิน</a>
            <a
              href={SHOP_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              IG: {SHOP_CONFIG.instagram.handle}
            </a>
          </div>
        </div>
      </footer>

      <ServiceDetailModal
        service={activeService}
        onClose={() => setActiveService(null)}
      />

      <QrModal isOpen={qrOpen} onClose={() => setQrOpen(false)} />

      <LightboxModal
        poster={lightboxPoster}
        onClose={() => setLightboxPoster(null)}
      />

      <MobileBottomNav onOpenQr={() => setQrOpen(true)} />

      <AnimatePresence>
        {toastMsg ? (
          <motion.div
            key="toast"
            className="toast show"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 12, x: '-50%' }}
            transition={SPRING_SNAPPY}
          >
            {toastMsg}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
