"use client";

import { useEffect, useRef } from "react";

export default function NotificationModal({ notification, onClose }) {
  const okButtonRef = useRef(null);

  useEffect(() => {
    if (!notification) return;
    okButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [notification, onClose]);

  if (!notification) return null;

  const tipe = notification.tipe || "info";
  const labelMap = {
    sukses: "Hasil Siap",
    peringatan: "Perlu Perhatian",
    bahaya: "Periksa Kembali",
    info: "Informasi",
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-message"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <span className={`modal-badge ${tipe}`}>{labelMap[tipe] || "Informasi"}</span>
        <h2 id="modal-title">{notification.judul}</h2>
        <p id="modal-message">{notification.pesan}</p>
        <button
          ref={okButtonRef}
          type="button"
          className="btn-pill btn-primary modal-ok-btn"
          onClick={onClose}
        >
          OK
        </button>
      </div>
    </div>
  );
}
