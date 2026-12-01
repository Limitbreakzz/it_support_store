import { motion } from 'motion/react';
import { formatPrice } from '../data/services.js';
import { SPRING_SNAPPY, fadeUpItem, staggerContainer } from '../hooks/useMotion.js';
import Modal from './Modal.jsx';

export default function ServiceDetailModal({ service, onClose }) {
  const isFree = service?.price === 0;

  return (
    <Modal
      isOpen={Boolean(service)}
      onClose={onClose}
      labelledBy="serviceDetailTitle"
      dialogClassName="modal-service"
      closeClassName="modal-close-float"
    >
      {service ? (
        <>
          <div className="modal-service-hero">
            <img
              src={service.image}
              alt={service.name}
              width="640"
              height="360"
              decoding="async"
            />
            <div className="modal-service-hero-overlay">
              <span className="detail-cat-pill">{service.categoryLabel}</span>
            </div>
          </div>

          <motion.div
            className="modal-service-content"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="detail-top-row" variants={fadeUpItem}>
              <div>
                <h2 id="serviceDetailTitle" className="detail-title">
                  {service.name}
                </h2>
                <span className="detail-duration">
                  <svg
                    className="icon-xs"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  ระยะเวลาโดยประมาณ: {service.duration}
                </span>
              </div>
              <span className={`detail-price-pill ${isFree ? 'is-free' : ''}`}>
                {formatPrice(service.price)}
              </span>
            </motion.div>

            <motion.p className="detail-summary" variants={fadeUpItem}>
              {service.summary}
            </motion.p>

            <motion.div className="detail-block" variants={fadeUpItem}>
              <h3>สิ่งที่ทำให้ในบริการนี้</h3>
              <ul className="detail-includes">
                {service.includes.map((point, idx) => (
                  <li key={idx}>
                    <span className="detail-check-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div className="detail-block" variants={fadeUpItem}>
              <h3>ขั้นตอนการให้บริการ</h3>
              <ol className="detail-steps">
                {service.steps.map((step, idx) => (
                  <li key={idx}>
                    <span className="detail-step-num">{idx + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </motion.div>

            {service.prepNote ? (
              <motion.div className="detail-prep-box" variants={fadeUpItem}>
                <strong>ข้อแนะนำก่อนมารับบริการ:</strong> {service.prepNote}
              </motion.div>
            ) : null}

            <motion.div className="detail-actions" variants={fadeUpItem}>
              <motion.a
                href="#contact"
                className="btn btn-primary btn-lg"
                onClick={onClose}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
              >
                ดูเวลาทำการ &amp; ช่องทางติดต่อ
              </motion.a>
              <motion.button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={onClose}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
              >
                ปิดหน้าต่าง
              </motion.button>
            </motion.div>
          </motion.div>
        </>
      ) : null}
    </Modal>
  );
}
