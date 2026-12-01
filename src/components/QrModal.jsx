import { SHOP_CONFIG } from '../data/services.js';
import Modal from './Modal.jsx';

export default function QrModal({ isOpen, onClose }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="qrModalTitle"
      dialogClassName="modal-qr"
    >
      <div className="modal-qr-main">
        <h2 id="qrModalTitle">สแกน QR ทำแบบประเมินความพึงพอใจ</h2>
        <p className="modal-qr-sub">เปิดกล้องมือถือสแกนได้เลย — ใช้เวลาไม่ถึง 1 นาที</p>
        <div className="modal-qr-frame">
          <img
            src={SHOP_CONFIG.qrImage}
            alt="QR Code แบบประเมินความพึงพอใจ IT Support"
            width="800"
            height="1000"
            decoding="async"
          />
        </div>
      </div>
    </Modal>
  );
}
