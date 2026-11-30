import React, { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import mosaicData from '../data/mosaicData.json';
import RevealOnScroll from './RevealOnScroll.jsx';
import { assetUrl } from '../utils/assetUrl.js';

function LoopingVideoTile({ vid, idx, onOpen }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.muted = true;
          if (el.readyState === 0) el.load();
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <button
      onClick={() => onOpen(vid)}
      style={{
        position: 'relative',
        padding: 0,
        border: '1px solid rgba(255,255,255,0.14)',
        borderRadius: 8,
        background: '#080808',
        aspectRatio: '9 / 14',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 0.25s ease, border-color 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.03)';
        e.currentTarget.style.borderColor = 'rgba(235, 213, 179, 0.7)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)';
      }}
    >
      <video
        ref={videoRef}
        src={assetUrl(vid.src)}
        poster={vid.thumb ? assetUrl(vid.thumb) : undefined}
        muted
        loop
        playsInline
        preload="none"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 45%)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          padding: '8px 10px',
          pointerEvents: 'none',
        }}
      >
        <span
          className="font-mono-film"
          style={{
            fontSize: 9,
            letterSpacing: '0.14em',
            color: '#e5e5e5',
          }}
        >
          #{String(idx + 1).padStart(2, '0')}
        </span>
        <Play size={12} color="#EBD5B3" fill="#EBD5B3" />
      </div>
    </button>
  );
}

export default function VideoVaultSection() {
  const videos = (mosaicData.videos || []).slice(0, 52);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo]);

  if (videos.length === 0) return null;

  return (
    <section
      id="videos"
      style={{
        padding: '5.5rem 0',
        background: 'rgba(5, 5, 5, 0.9)',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
      }}
    >
      <div className="container-cinema">
        {/* Section Header */}
        <RevealOnScroll>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 16,
              marginBottom: 32,
            }}
          >
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)',
                  lineHeight: 0.92,
                  color: '#ffffff',
                }}
              >
                THE VIDEO ARCHIVE
              </h2>
            </div>

            <p
              className="font-serif-cinema"
              style={{
                fontSize: '1.3rem',
                fontStyle: 'italic',
                lineHeight: 1.5,
                color: '#cccccc',
              }}
            >
              “Kuch pal sirf tasveeron mein nahi, awaaz aur hasi mein bhi qaid hain.”
            </p>
          </div>
        </RevealOnScroll>
      </div>

      {/* Full-Width 13x4 Instant Thumbnail Grid (Zero Buffering Until Clicked) */}
      <div
        style={{
          width: '100%',
          padding: '0 6px',
          display: 'grid',
          gridTemplateColumns: 'repeat(13, minmax(0, 1fr))',
          gap: 6,
        }}
      >
        {videos.map((vid, idx) => (
          <LoopingVideoTile
            key={vid.id}
            vid={vid}
            idx={idx}
            onOpen={setActiveVideo}
          />
        ))}
      </div>

      {/* Cinema Player Modal with Sound + Loop on Click */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10060,
            background: 'rgba(4,4,4,0.94)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <button
            onClick={() => setActiveVideo(null)}
            aria-label="Close video"
            style={{
              position: 'fixed',
              top: 20,
              right: 24,
              width: 38,
              height: 38,
              background: '#111111',
              border: '1px solid rgba(235, 213, 179, 0.5)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10062,
            }}
          >
            <X size={18} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              borderRadius: 16,
              border: '1px solid rgba(235, 213, 179, 0.35)',
              boxShadow:
                '0 24px 90px rgba(235, 213, 179, 0.18), 0 0 60px rgba(235, 213, 179, 0.1)',
              overflow: 'hidden',
              background: '#050505',
            }}
          >
            <video
              src={assetUrl(activeVideo.src)}
              controls
              autoPlay
              loop
              playsInline
              style={{
                maxWidth: '90vw',
                maxHeight: '85vh',
                display: 'block',
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
