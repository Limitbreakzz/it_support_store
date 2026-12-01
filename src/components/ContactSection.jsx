import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { POSTERS, SHOP_CONFIG } from '../data/services.js';
import {
  EASE_OUT_EXPO,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  fadeUpItem,
  staggerContainer,
} from '../hooks/useMotion.js';

const WEEKDAYS = [
  { label: 'จันทร์', day: 1 },
  { label: 'อังคาร', day: 2 },
  { label: 'พุธ', day: 3 },
  { label: 'พฤหัสฯ', day: 4 },
  { label: 'ศุกร์', day: 5 },
];

export default function ContactSection({ onCopyPhone, onOpenLightbox }) {
  const [copiedPhone, setCopiedPhone] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const handleCopy = (raw) => {
    onCopyPhone(raw);
    setCopiedPhone(raw);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedPhone(''), 2000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <h2 className="section-title">เวลาทำการ &amp; ช่องทางติดต่อ</h2>
          <p className="section-desc">
            สอบถามอาการเบื้องต้น นัดคิว หรือติดตามข่าวสารจากทีมงาน{' '}
            <span translate="no">{SHOP_CONFIG.name}</span>
          </p>
        </motion.div>

        <motion.div
          className="contact-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.div className="info-card" variants={fadeUpItem} whileHover={{ y: -4 }} transition={SPRING_SNAPPY}>
            <div className="info-card-icon blue" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <h3>เวลาทำการ</h3>
            <div className="days-badges">
              {WEEKDAYS.map((d) => (
                <span
                  key={d.day}
                  className={`day-pill ${SHOP_CONFIG.openDays.includes(d.day) ? 'active' : ''}`}
                >
                  {d.label}
                </span>
              ))}
            </div>
            <p className="hours-big">{SHOP_CONFIG.hoursText}</p>
            <p className="info-muted">เปิดให้บริการทุกวันจันทร์ อังคาร และศุกร์</p>
          </motion.div>

          <motion.div className="info-card" variants={fadeUpItem} whileHover={{ y: -4 }} transition={SPRING_SNAPPY}>
            <div className="info-card-icon indigo" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <h3>เบอร์ติดต่อ</h3>
            <div className="phone-list">
              {SHOP_CONFIG.phones.map((phone) => {
                const isCopied = copiedPhone === phone.raw;
                return (
                  <div key={phone.raw} className="phone-row">
                    <a href={`tel:${phone.raw}`} className="phone-link">
                      {phone.display}
                    </a>
                    <motion.button
                      type="button"
                      className={`copy-btn ${isCopied ? 'copied' : ''}`}
                      onClick={() => handleCopy(phone.raw)}
                      aria-label={`คัดลอกเบอร์ ${phone.raw}`}
                      whileTap={{ scale: 0.94 }}
                    >
                      {isCopied ? 'คัดลอกแล้ว' : 'คัดลอก'}
                    </motion.button>
                  </div>
                );
              })}
            </div>
            <p className="info-muted">โทรสอบถามอาการหรือเช็คคิวว่างได้เลย</p>
          </motion.div>

          <motion.div className="info-card" variants={fadeUpItem} whileHover={{ y: -4 }} transition={SPRING_SNAPPY}>
            <div className="info-card-icon pink" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </div>
            <h3>Instagram ร้าน</h3>
            <p className="ig-handle" translate="no">
              {SHOP_CONFIG.instagram.handle}
            </p>
            <motion.a
              href={SHOP_CONFIG.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ig"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
            >
              ติดตามบน Instagram
            </motion.a>
            <p className="info-muted">ทักแชทสอบถามหรือดูผลงานการซ่อมได้</p>
          </motion.div>
        </motion.div>

        <motion.div
          className="posters-box"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <div className="posters-header">
            <h3>โปสเตอร์ประชาสัมพันธ์ร้าน</h3>
            <span>คลิกที่รูปเพื่อดูขนาดเต็ม</span>
          </div>
          <div className="posters-grid">
            {POSTERS.map((poster) => (
              <motion.button
                key={poster.src}
                type="button"
                className="poster-thumb"
                onClick={() => onOpenLightbox(poster)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_SNAPPY}
              >
                <img
                  src={poster.src}
                  alt={poster.title}
                  width="400"
                  height="220"
                  loading="lazy"
                  decoding="async"
                />
                <span className="poster-caption">{poster.caption}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
