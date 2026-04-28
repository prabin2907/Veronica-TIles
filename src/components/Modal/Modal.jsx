import { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import './Modal.css';

export default function Modal() {
  const { modalStone, closeModal, gotoSection } = useApp();

  useEffect(() => {
    document.body.style.overflow = modalStone ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modalStone]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [closeModal]);

  if (!modalStone) return null;

  return (
    <div className="modal-bg open" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
      <div className="mbox">
        <div className={`mswatch ${modalStone.sw}`} />
        <button className="mclose" onClick={closeModal}>✕</button>
        <div className="mbody">
          <div className="mtype">{modalStone.type}</div>
          <div className="mname">{modalStone.name}</div>
          <p className="mdesc">{modalStone.desc}</p>
          <button
            className="menq"
            onClick={() => { closeModal(); gotoSection('contact-s'); }}
          >
            Enquire About This Stone →
          </button>
        </div>
      </div>
    </div>
  );
}
