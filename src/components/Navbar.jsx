import { motion, useScroll, useSpring } from 'motion/react';
import { SHOP_CONFIG } from '../data/services.js';
import { SPRING_SNAPPY } from '../hooks/useMotion.js';

export default function Navbar({ isOpen, onOpenQr }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="navbar">
      <a href="#main-content" className="skip-link">
        ข้ามไปยังเนื้อหาหลัก
      </a>

      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand"
          aria-label="IT Support หน้าแรก"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.location.hash) {
              window.history.replaceState({}, '', window.location.pathname + window.location.search);
            }
          }}
        >
          <motion.span
            className="brand-icon"
            aria-hidden="true"
            whileHover={{ rotate: -8, scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING_SNAPPY}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 3l3 3-2 2-1.5-1.5L12 12" />
              <path d="M12.7 11.3a2 2 0 0 0-2.8 0l-5.2 5.2a2.4 2.4 0 1 0 3.4 3.4l5.2-5.2a2 2 0 0 0 0-2.8z" />
              <line x1="7.5" y1="16.5" x2="9.5" y2="14.5" />
            </svg>
          </motion.span>
          <span className="brand-text">
            <strong translate="no">{SHOP_CONFIG.name}</strong>
            <small>บริการซ่อมคอมและซอฟต์แวร์</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="เมนูหลัก">
          <a href="#services">รายการและราคา</a>
          <a href="#feedback">แบบประเมิน (QR)</a>
          <a href="#contact">เวลาทำการ &amp; ติดต่อ</a>
        </nav>

        <div className="nav-actions">
          <span
            className={`status-pill ${isOpen ? 'is-open' : 'is-closed'}`}
            aria-live="polite"
          >
            <span className="status-dot" aria-hidden="true" />
            <span>{isOpen ? 'เปิดให้บริการขณะนี้' : 'ปิดทำการขณะนี้'}</span>
          </span>
          <motion.button
            type="button"
            className="btn btn-primary btn-sm nav-qr-btn"
            onClick={onOpenQr}
            whileHover={{ y: -1.5, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <svg
              className="icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path d="M14 14h3v3h-3zM20 14v3h-1M14 20h3M20 20h.01" />
            </svg>
            <span>แสดง QR ประเมิน</span>
          </motion.button>
        </div>
      </div>

      {/* Scroll-linked progress bar */}
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX }}
        aria-hidden="true"
      />
    </header>
  );
}
