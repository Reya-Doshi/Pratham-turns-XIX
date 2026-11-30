import React, { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import mosaicData from '../data/mosaicData.json';
import { assetUrl } from '../utils/assetUrl.js';

export default function FlipPhotomosaic({
  flipped = false,
  width = '100%',
}) {
  const { cols, rows, items, grownCells, childCells } = mosaicData;
  const [zoomedItem, setZoomedItem] = useState(null);

  useEffect(() => {
    setZoomedItem(null);
  }, [flipped]);

  useEffect(() => {
    if (!zoomedItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedItem]);

  const tiles = useMemo(() => {
    const gList = grownCells || [];
    const cList = childCells || [];

    return gList.map((g, idx) => {
      const c = cList[idx] || g;
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const delayMs = Math.round((row + col) * 9);

      return {
        idx,
        delayMs,
        frontItem: items[g.t],
        frontBg: g.bg === 1,
        frontBr: g.br,
        backItem: items[c.t],
        backBg: c.bg === 1,
        backBr: c.br,
      };
    });
  }, [cols, items, grownCells, childCells]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        aspectRatio: `${cols} / ${rows}`,
        maxHeight: '68vh',
        margin: '0 auto',
        userSelect: 'none',
        perspective: 1400,
        background: '#050505',
        overflow: 'hidden',
      }}
    >
      {/* True Color-Matched Photomosaic Grid */}
      <div
        className={`mosaic-grid ${flipped ? 'is-flipped' : ''}`}
        style={{
          position: 'relative',
          zIndex: 1,
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          gap: 0,
          width: '100%',
          height: '100%',
        }}
      >
        {tiles.map((tile) => (
          <div
            key={tile.idx}
            className="mosaic-cell mosaic-cell-zoomable"
            onClick={() => {
              const chosen = flipped ? tile.backItem : tile.frontItem;
              setZoomedItem(chosen);
            }}
          >
            <div
              className="mosaic-card"
              style={{ transitionDelay: `${tile.delayMs}ms` }}
            >
              <div className="mosaic-face" style={{ backgroundColor: '#050505' }}>
                <img
                  src={assetUrl(tile.frontItem.thumb)}
                  alt=""
                  loading="eager"
                  decoding="async"
                  style={{
                    opacity: 0.45,
                    filter: 'brightness(1.08) contrast(0.95)',
                  }}
                />
              </div>
              <div
                className="mosaic-face mosaic-face-back"
                style={{ backgroundColor: '#050505' }}
              >
                <img
                  src={assetUrl(tile.backItem.thumb)}
                  alt=""
                  loading="eager"
                  decoding="async"
                  style={{
                    opacity: 0.45,
                    filter: 'brightness(1.08) contrast(0.95)',
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Strong main portrait over lighter small tile images */}
      <img
        src={assetUrl(mosaicData.grownOverlay)}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          pointerEvents: 'none',
          opacity: flipped ? 0 : 0.78,
          filter: 'contrast(1.14) brightness(0.96)',
          transition: 'opacity 0.65s ease',
        }}
      />
      <img
        src={assetUrl(mosaicData.childOverlay)}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          pointerEvents: 'none',
          opacity: flipped ? 0.78 : 0,
          filter: 'contrast(1.14) brightness(0.96)',
          transition: 'opacity 0.65s ease',
        }}
      />

      {/* Crisp In-Screen Zoom (Zero Blur) */}
      {zoomedItem && (
        <div
          onClick={() => setZoomedItem(null)}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 50,
            background: 'rgba(5, 5, 5, 0.86)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            cursor: 'zoom-out',
          }}
        >
          <button
            onClick={() => setZoomedItem(null)}
            aria-label="Close zoomed photo"
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              width: 34,
              height: 34,
              background: '#050505',
              border: '1px solid rgba(235, 213, 179, 0.7)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 52,
            }}
          >
            <X size={16} />
          </button>

          <img
            src={assetUrl(zoomedItem.full)}
            alt={zoomedItem.name}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '92%',
              maxHeight: '92%',
              objectFit: 'contain',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.95)',
              border: '2px solid #EBD5B3',
            }}
          />
        </div>
      )}
    </div>
  );
}
