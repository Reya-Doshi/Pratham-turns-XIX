import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl.js';

export default function PhotoZoomModal({ items, activeIndex, onClose, onSelectIndex }) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const item = items[activeIndex];

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        background: 'rgba(4, 4, 4, 0.92)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      {/* Top Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          top: 18,
          right: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          zIndex: 10052,
        }}
      >
        <button
          onClick={() => setZoomed((z) => !z)}
          className="font-mono-film"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: '#111111',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#ffffff',
            padding: '7px 12px',
            fontSize: 11,
            letterSpacing: '0.14em',
            cursor: 'pointer',
          }}
        >
          {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
          {zoomed ? 'FIT' : 'ZOOM'}
        </button>
        <button
          onClick={onClose}
          aria-label="Close zoom"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 34,
            height: 34,
            background: '#111111',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#ffffff',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Prev Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSelectIndex((activeIndex - 1 + items.length) % items.length);
        }}
        aria-label="Previous photo"
        style={{
          position: 'fixed',
          left: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          background: '#111111',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#ffffff',
          width: 44,
          height: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 10052,
        }}
      >
        <ChevronLeft size={20} />
      </button>

      {/* Polaroid-Style Lightbox Frame */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          setZoomed((z) => !z);
        }}
        style={{
          background: '#f5f1e8',
          color: '#1a1a1a',
          padding: '14px 14px 18px',
          borderRadius: 4,
          maxWidth: zoomed ? '96vw' : 'min(88vw, 720px)',
          maxHeight: zoomed ? '92vh' : '86vh',
          overflow: zoomed ? 'auto' : 'hidden',
          cursor: zoomed ? 'zoom-out' : 'zoom-in',
          boxShadow: '0 28px 90px rgba(0, 0, 0, 0.92)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <img
          src={assetUrl(item.full)}
          alt={item.name}
          style={{
            maxWidth: zoomed ? 'none' : '100%',
            maxHeight: zoomed ? 'none' : '72vh',
            width: zoomed ? 'min(1400px, 140vw)' : 'auto',
            objectFit: 'contain',
            display: 'block',
          }}
        />
        <div
          style={{
            width: '100%',
            marginTop: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '0 4px',
          }}
        >
          <span
            className="font-serif-cinema"
            style={{ fontSize: '1.15rem', fontStyle: 'italic', color: '#262626' }}
          >
            Pratham — Chapter XIX
          </span>
          <span
            className="font-mono-film"
            style={{ fontSize: 10, letterSpacing: '0.18em', color: '#6b6b6b' }}
          >
            FRAME #{String(activeIndex + 1).padStart(3, '0')} / {items.length}
          </span>
        </div>
      </div>

      {/* Next Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSelectIndex((activeIndex + 1) % items.length);
        }}
        aria-label="Next photo"
        style={{
          position: 'fixed',
          right: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          background: '#111111',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#ffffff',
          width: 44,
          height: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 10052,
        }}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
