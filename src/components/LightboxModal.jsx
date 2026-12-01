import Modal from './Modal.jsx';

export default function LightboxModal({ poster, onClose }) {
  return (
    <Modal
      isOpen={Boolean(poster)}
      onClose={onClose}
      labelledBy="lightboxTitle"
      dialogClassName="modal-lightbox"
    >
      {poster ? (
        <>
          <h3 id="lightboxTitle" className="lightbox-title">
            {poster.title}
          </h3>
          <img
            src={poster.src}
            alt={poster.title}
            className="lightbox-img"
            width="800"
            height="1100"
            decoding="async"
          />
        </>
      ) : null}
    </Modal>
  );
}
