import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Play } from 'lucide-react';
import mosaicData from '../data/mosaicData.json';
import RevealOnScroll from './RevealOnScroll.jsx';

const VIDEO_CHAPTERS = [
  { id: 'all', label: 'ALL CLIPS' },
  { id: 'childhood', label: 'CHILDHOOD' },
  { id: 'chaos', label: 'CHAOS' },
  { id: 'trips', label: 'TRIPS' },
  { id: 'nineteenth', label: '19TH' },
];

export default function VideoVaultSection() {
  const videos = mosaicData.videos || [];
  const [activeIdx, setActiveIdx] = useState(0);
  const [chapter, setChapter] = useState('all');

  const chapterRanges = useMemo(() => {
    const n = videos.length;
    const q = Math.ceil(n / 4);
    return {
      all: [0, n],
      childhood: [0, q],
      chaos: [q, q * 2],
      trips: [q * 2, q * 3],
      nineteenth: [q * 3, n],
    };
  }, [videos.length]);

  if (videos.length === 0) return null;

  const activeVideo = videos[activeIdx] || videos[0];
  const [start, end] = chapterRanges[chapter] || [0, videos.length];
  const visibleVideos = videos.slice(start, end);

  const handleSelectChapter = (chapId) => {
    setChapter(chapId);
    const [s] = chapterRanges[chapId] || [0];
    setActiveIdx(s);
  };

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + videos.length) % videos.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % videos.length);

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
              marginBottom: 28,
            }}
          >
            <div>
              <div
                className="font-mono-film"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 11,
                  letterSpacing: '0.24em',
                  color: '#EBD5B3',
                  marginBottom: 8,
                }}
              >
                <Film size={13} />
                SCREENING ROOM // {videos.length} CLIPS
              </div>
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

        {/* Cinema Bezel with Warm Ambient Glow */}
        <div
          style={{
            background: '#080808',
            border: '1px solid rgba(235, 213, 179, 0.28)',
            borderRadius: 16,
            padding: '18px',
            marginBottom: 22,
            boxShadow:
              '0 24px 90px rgba(235, 213, 179, 0.14), 0 0 60px rgba(235, 213, 179, 0.08)',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 'min(62vh, 520px)',
              background: '#020202',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <video
              key={activeVideo.src}
              src={activeVideo.src}
              controls
              playsInline
              preload="metadata"
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
              }}
            />
          </div>

          {/* Theater Footer Bar */}
          <div
            style={{
              marginTop: 14,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div
              className="font-mono-film"
              style={{
                fontSize: 11,
                letterSpacing: '0.2em',
                color: '#EBD5B3',
              }}
            >
              NOW PLAYING // CLIP {String(activeIdx + 1).padStart(2, '0')} OF{' '}
              {videos.length}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={handlePrev}
                className="font-mono-film"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#111111',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 9999,
                  padding: '8px 16px',
                  fontSize: 11,
                  letterSpacing: '0.15em',
                  cursor: 'pointer',
                }}
              >
                <ChevronLeft size={14} />
                PREV
              </button>
              <button
                onClick={handleNext}
                className="font-mono-film"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#EBD5B3',
                  color: '#050505',
                  border: 'none',
                  borderRadius: 9999,
                  padding: '8px 18px',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  cursor: 'pointer',
                }}
              >
                NEXT
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Mini-Chapter Filter Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 8,
            marginBottom: 14,
          }}
        >
          {VIDEO_CHAPTERS.map((ch) => {
            const active = chapter === ch.id;
            return (
              <button
                key={ch.id}
                onClick={() => handleSelectChapter(ch.id)}
                className="font-mono-film"
                style={{
                  background: active ? 'rgba(235, 213, 179, 0.16)' : 'transparent',
                  color: active ? '#EBD5B3' : '#8c8c8c',
                  border: active
                    ? '1px solid rgba(235, 213, 179, 0.5)'
                    : '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 9999,
                  padding: '6px 14px',
                  fontSize: 10,
                  letterSpacing: '0.18em',
                  cursor: 'pointer',
                }}
              >
                {ch.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Scrollable Filmstrip Scrubber */}
        <div
          style={{
            background: '#090909',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            padding: '10px 0',
          }}
        >
          <div className="film-sprockets" style={{ marginBottom: 10 }} />

          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'nowrap',
              gap: 10,
              overflowX: 'auto',
              padding: '0 12px 6px',
              scrollSnapType: 'x proximity',
            }}
          >
            {visibleVideos.map((vid, localIdx) => {
              const globalIdx = start + localIdx;
              const isActive = globalIdx === activeIdx;
              return (
                <button
                  key={vid.id}
                  onClick={() => setActiveIdx(globalIdx)}
                  style={{
                    position: 'relative',
                    flex: '0 0 165px',
                    padding: 0,
                    border: isActive
                      ? '2px solid #EBD5B3'
                      : '1px solid rgba(255,255,255,0.16)',
                    borderRadius: 6,
                    background: '#0a0a0a',
                    aspectRatio: '16 / 10',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    scrollSnapAlign: 'start',
                  }}
                >
                  <video
                    src={`${vid.src}#t=0.5`}
                    muted
                    playsInline
                    preload="none"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      opacity: isActive ? 1 : 0.72,
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(0,0,0,0.82) 0%, transparent 55%)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      padding: '6px 8px',
                      pointerEvents: 'none',
                    }}
                  >
                    <span
                      className="font-mono-film"
                      style={{
                        fontSize: 9,
                        letterSpacing: '0.14em',
                        color: isActive ? '#EBD5B3' : '#e5e5e5',
                      }}
                    >
                      #{String(globalIdx + 1).padStart(2, '0')}
                    </span>
                    <Play
                      size={11}
                      color={isActive ? '#EBD5B3' : '#ffffff'}
                      fill={isActive ? '#EBD5B3' : '#ffffff'}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="film-sprockets" style={{ marginTop: 8 }} />
        </div>
      </div>
    </section>
  );
}
