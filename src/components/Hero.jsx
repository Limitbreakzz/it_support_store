import { motion } from 'motion/react';
import { HIGHLIGHTS, SHOP_CONFIG } from '../data/services.js';
import {
  EASE_OUT_EXPO,
  SPRING_GENTLE,
  SPRING_SNAPPY,
  fadeUpItem,
  staggerContainer,
} from '../hooks/useMotion.js';

function HighlightIcon({ type }) {
  switch (type) {
    case 'search':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <path d="M8 11h6M11 8v6" />
        </svg>
      );
    case 'windows':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="8" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
          <rect x="13" y="13" width="8" height="8" rx="1" />
        </svg>
      );
    case 'office':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
  }
}

const HIGHLIGHT_TONES = {
  search: 'tone-green',
  windows: 'tone-cobalt',
  office: 'tone-coral',
  wrench: 'tone-amber',
};

export default function Hero({ onOpenQr }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            className="hero-content"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="hero-badge" variants={fadeUpItem}>
              <span className="hero-badge-dot" aria-hidden="true" />
              บริการ IT ครบวงจร ราคาเป็นกันเอง
            </motion.div>

            <motion.h1 className="hero-title" variants={fadeUpItem}>
              <span translate="no">{SHOP_CONFIG.name}</span>
              <br />
              <span className="hero-accent">เช็คปัญหา แก้ไขให้จบ</span>
              <br />
              ครบจบในที่เดียว
            </motion.h1>

            <motion.p className="hero-subtitle" variants={fadeUpItem}>
              รับลง Windows, ติดตั้ง Microsoft Office, แก้ไขปัญหาซอฟต์แวร์ และทำความสะอาด-ประกอบคอมพิวเตอร์{' '}
              <strong>ตรวจเช็คอาการเบื้องต้นฟรี!</strong> ไม่มีค่าใช้จ่ายแอบแฝง
            </motion.p>

            <motion.div className="hero-cta" variants={fadeUpItem}>
              <motion.a
                href="#services"
                className="btn btn-primary btn-lg"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
              >
                ดูตารางราคาบริการ
                <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </motion.a>
              <motion.button
                type="button"
                className="btn btn-surface btn-lg hero-qr-btn"
                onClick={onOpenQr}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
              >
                <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <path d="M14 14h3v3h-3zM20 14v3h-1M14 20h3M20 20h.01" />
                </svg>
                สแกน QR ประเมินหลังบริการ
              </motion.button>
            </motion.div>

            <motion.div className="hero-hours-bar" variants={fadeUpItem}>
              <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>
                เปิดให้บริการ <strong>{SHOP_CONFIG.daysText}</strong> เวลา{' '}
                <strong>{SHOP_CONFIG.hoursText}</strong>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual-stage"
            initial={{ opacity: 0, scale: 0.9, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.12 }}
          >
            <motion.div
              className="hero-visual-card"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src="/assets/hero-workshop.jpg"
                alt="ภาพประกอบบริการซ่อมคอมพิวเตอร์ โน๊ตบุ๊ก และติดตั้งซอฟต์แวร์ IT Support"
                className="hero-visual-img"
                width="800"
                height="500"
                fetchPriority="high"
              />
            </motion.div>

            <motion.div
              className="float-chip float-chip-top"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.75, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.3 },
                scale: { ...SPRING_GENTLE, delay: 0.3 },
                x: { ...SPRING_GENTLE, delay: 0.3 },
                y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
              }}
            >
              <span className="float-chip-icon green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span>ตรวจเช็คอาการ <strong>ฟรี!</strong></span>
            </motion.div>

            <motion.div
              className="float-chip float-chip-bottom-left"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.75, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: [0, -9, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.45 },
                scale: { ...SPRING_GENTLE, delay: 0.45 },
                y: { duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
              }}
            >
              <span className="float-chip-icon coral">
                <svg className="spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09c-.66 0-1.25.4-1.51 1z" />
                </svg>
              </span>
              <span>ซ่อมด่วนเริ่มต้น <strong>50.-</strong></span>
            </motion.div>

            <motion.div
              className="float-chip float-chip-bottom-right"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.75, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: [0, -11, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.6 },
                scale: { ...SPRING_GENTLE, delay: 0.6 },
                x: { ...SPRING_GENTLE, delay: 0.6 },
                y: { duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 1.2 },
              }}
            >
              <span className="float-chip-icon cobalt">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="8" height="8" rx="1" />
                  <rect x="13" y="3" width="8" height="8" rx="1" />
                  <rect x="3" y="13" width="8" height="8" rx="1" />
                  <rect x="13" y="13" width="8" height="8" rx="1" />
                </svg>
              </span>
              <span>ลง Windows <strong>150.-</strong></span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="hero-highlights"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {HIGHLIGHTS.map((item) => (
            <motion.div
              key={item.id}
              className={`highlight-card ${item.isFree ? 'highlight-free' : ''}`}
              variants={fadeUpItem}
              whileHover={{ y: -4 }}
              transition={SPRING_SNAPPY}
            >
              <div
                className={`highlight-icon ${HIGHLIGHT_TONES[item.icon] || 'tone-amber'}`}
                aria-hidden="true"
              >
                <HighlightIcon type={item.icon} />
              </div>
              <div className="highlight-info">
                <span className="highlight-label">{item.label}</span>
                <strong className={`highlight-price ${item.isFree ? 'free' : ''}`}>
                  {item.priceText}
                </strong>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
