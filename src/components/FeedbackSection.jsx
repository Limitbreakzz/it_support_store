import { motion } from 'motion/react';
import { SHOP_CONFIG } from '../data/services.js';
import {
  EASE_OUT_EXPO,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  fadeUpItem,
  staggerContainer,
} from '../hooks/useMotion.js';

export default function FeedbackSection({ onOpenQr }) {
  return (
    <section id="feedback" className="section feedback-section">
      <div className="container">
        <motion.div
          className="feedback-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        >
          <motion.div
            className="feedback-info"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <motion.div className="feedback-artwork-wrap" variants={fadeUpItem}>
              <img
                src="/assets/feedback-visual.jpg"
                alt="ภาพประกอบการสแกน QR Code แบบประเมินความพึงพอใจหลังรับบริการ"
                className="feedback-artwork-img"
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
              />
              <span className="feedback-stars-pill" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                </svg>
                ประเมินความพึงพอใจ
              </span>
            </motion.div>

            <motion.h2 className="feedback-title" variants={fadeUpItem}>
              แบบประเมินความพึงพอใจ
            </motion.h2>
            <motion.p className="feedback-desc" variants={fadeUpItem}>
              ขอบคุณที่ใช้บริการ <strong translate="no">{SHOP_CONFIG.name}</strong>{' '}
              ความคิดเห็นของท่านมีค่าอย่างยิ่งในการนำไปพัฒนาคุณภาพการให้บริการของเราให้ดียิ่งขึ้น
            </motion.p>

            <motion.ol className="feedback-steps" variants={fadeUpItem}>
              <li>
                <span className="step-num">1</span>
                <div>
                  <strong>เปิดกล้องมือถือ</strong> หรือแอปสแกน QR Code (เช่น LINE)
                </div>
              </li>
              <li>
                <span className="step-num">2</span>
                <div>
                  <strong>สแกน QR Code</strong> ด้านข้างนี้เพื่อเข้าสู่หน้าแบบประเมิน
                </div>
              </li>
              <li>
                <span className="step-num">3</span>
                <div>
                  <strong>ให้คะแนนและข้อเสนอแนะ</strong> ใช้เวลาไม่ถึง 1 นาที
                </div>
              </li>
            </motion.ol>

            <motion.div className="feedback-actions" variants={fadeUpItem}>
              <motion.button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={onOpenQr}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
              >
                <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
                ขยาย QR เต็มหน้าจอ (สำหรับหน้าร้าน)
              </motion.button>
              <span className="shortcut-hint">
                คีย์ลัดสำหรับพนักงานหน้าร้าน: กดปุ่ม <kbd>Q</kbd>
              </span>
            </motion.div>
          </motion.div>

          <div className="feedback-qr-wrap">
            <motion.button
              type="button"
              className="qr-poster-btn"
              onClick={onOpenQr}
              aria-label="คลิกเพื่อขยาย QR Code แบบประเมินความพึงพอใจ"
              whileHover={{ y: -5, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_SNAPPY}
            >
              <img
                src={SHOP_CONFIG.qrImage}
                alt="QR Code แบบประเมินความพึงพอใจ IT Support"
                className="qr-poster-img"
                width="680"
                height="850"
                loading="lazy"
                decoding="async"
              />
              <span className="qr-zoom-hint">
                <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                คลิกเพื่อขยายใหญ่
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
