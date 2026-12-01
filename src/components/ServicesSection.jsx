import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, formatPrice } from '../data/services.js';
import { EASE_OUT_EXPO, SPRING_SNAPPY, VIEWPORT_ONCE } from '../hooks/useMotion.js';

const VALID_FILTERS = new Set(['all', 'software', 'hardware', 'free']);

// Single-pass hoisted counts (computed once at module load)
const CATEGORY_COUNTS = SERVICES.reduce(
  (acc, item) => {
    if (item.categoryId === 'software') acc.software += 1;
    if (item.categoryId === 'hardware') acc.hardware += 1;
    if (item.price === 0) acc.free += 1;
    return acc;
  },
  { all: SERVICES.length, software: 0, hardware: 0, free: 0 }
);

const FILTER_TABS = [
  { id: 'all', label: 'ทั้งหมด', count: CATEGORY_COUNTS.all },
  { id: 'software', label: 'คอมพิวเตอร์และซอฟต์แวร์', count: CATEGORY_COUNTS.software },
  { id: 'hardware', label: 'ด้านฮาร์ดแวร์', count: CATEGORY_COUNTS.hardware },
  { id: 'free', label: 'บริการฟรี', count: CATEGORY_COUNTS.free },
];

function getInitialFilter() {
  if (typeof window === 'undefined') return 'all';
  const param = new URLSearchParams(window.location.search).get('category');
  return param && VALID_FILTERS.has(param) ? param : 'all';
}

export default function ServicesSection({ onSelectService }) {
  const [activeFilter, setActiveFilter] = useState(getInitialFilter);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (activeFilter === 'all') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', activeFilter);
    }
    window.history.replaceState({}, '', url);
  }, [activeFilter]);

  const visibleServices = SERVICES.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'free') return item.price === 0;
    return item.categoryId === activeFilter;
  });

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <h2 className="section-title">รายการบริการและราคา</h2>
          <p className="section-desc">
            ดูรายการบริการทั้งหมดว่า <strong>ทำอะไรบ้าง</strong> และ <strong>มีขั้นตอนอย่างไร</strong> — กดที่การ์ดเพื่อดูรายละเอียดเพิ่มเติมได้เลย
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="หมวดหมู่บริการ">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeFilterPill"
                    className="filter-tab-pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="filter-tab-label">
                  {tab.label}
                  <span className="tab-count">{tab.count}</span>
                </span>
              </button>
            );
          })}
        </div>

        {visibleServices.length === 0 ? (
          <div className="empty-state" role="status">
            <p>ไม่พบรายการบริการในหมวดหมู่นี้</p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setActiveFilter('all')}
            >
              ดูบริการทั้งหมด
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="service-cards-grid"
            role="tabpanel"
            aria-live="polite"
          >
            <AnimatePresence mode="popLayout">
              {visibleServices.map((item, idx) => {
                const isFree = item.price === 0;
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.92, y: 26 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    exit={{ opacity: 0, scale: 0.92, y: -10, transition: { duration: 0.16 } }}
                    whileHover={{ y: -8, scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{
                      ...SPRING_SNAPPY,
                      delay: Math.min((idx % 3) * 0.07, 0.2),
                    }}
                    className="service-card"
                    onClick={() => onSelectService(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectService(item);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`ดูรายละเอียดบริการ ${item.name} ราคา ${formatPrice(item.price)}`}
                  >
                    <div className="service-card-media">
                      <img
                        src={item.image}
                        alt={item.name}
                        width="640"
                        height="400"
                        loading="lazy"
                        decoding="async"
                      />
                      <span
                        className={`card-cat-badge ${
                          item.categoryId === 'software' ? 'cat-sw' : 'cat-hw'
                        }`}
                      >
                        {item.categoryId === 'software' ? 'ซอฟต์แวร์' : 'ฮาร์ดแวร์'}
                      </span>
                      <span className={`card-price-badge ${isFree ? 'is-free' : ''}`}>
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    <div className="service-card-body">
                      <h3 className="service-card-title">{item.name}</h3>
                      <p className="service-card-summary">{item.summary}</p>

                      <ul className="service-card-points">
                        {item.includes.slice(0, 2).map((point, idx) => (
                          <li key={idx}>
                            <svg
                              className="point-check"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="service-card-footer">
                        <span className="card-duration">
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
                          {item.duration}
                        </span>
                        <span className="card-more-link">
                          ดูขั้นตอนทำ
                          <svg
                            className="icon-xs"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12h14M13 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        <p className="services-note">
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
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <span>
            หมายเหตุ: สำหรับบริการประกอบคอมพิวเตอร์และเปลี่ยนอุปกรณ์ กรุณานำชิ้นส่วน/อะไหล่มาเอง ทีมงานตรวจเช็คอาการเบื้องต้นให้ฟรีทุกเคส
          </span>
        </p>
      </div>
    </section>
  );
}
