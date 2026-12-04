import React from 'react';
import mosaicData from '../data/mosaicData.json';
import RevealOnScroll from './RevealOnScroll.jsx';
import { assetUrl } from '../utils/assetUrl.js';

const REEL_CATEGORIES = [
  {
    key: 'throwbacks',
    reelNum: '01',
    code: 'REEL 01 // THE ARCHIVE',
    title: 'CHAPTERS THAT SHAPED YOU',
    quote: '“Every frame holds a piece of how you got here.”',
    direction: 'left',
  },
  {
    key: 'silly',
    reelNum: '02',
    code: 'REEL 02 // UNFILTERED',
    title: 'LAUGHS, CHAOS & CANDID MOMENTS',
    quote: '“The unscripted moments nobody planned—and nobody forgets.”',
    direction: 'right',
  },
  {
    key: 'memories',
    reelNum: '03',
    code: 'REEL 03 // THE JOURNEY',
    title: 'DAYS, NIGHTS & DETOURS',
    quote: '“With the people who made every mile worth it.”',
    direction: 'left',
  },
  {
    key: 'portraits',
    reelNum: '04',
    code: 'REEL 04 // CHAPTER XIX',
    title: 'STILL BECOMING',
    quote: '“Nineteen looks good on you.”',
    direction: 'right',
  },
];

function frameLabel(reelNum, idx) {
  const num = (idx % 26) + 1;
  const letter = String.fromCharCode(65 + Math.floor(idx / 26));
  return `${reelNum}${letter}${String(num).padStart(2, '0')}`;
}

export default function CategoryGallerySection({ onSelectPhoto }) {
  const { items, categories } = mosaicData;
  if (!categories) return null;

  return (
    <section
      id="vault"
      style={{
        background: 'rgba(5, 5, 5, 0.88)',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
      }}
    >
      {REEL_CATEGORIES.map((cat) => {
        const ids = categories[cat.key] || [];
        const photos = ids.map((id) => items[id]).filter(Boolean);
        const trackClass =
          cat.direction === 'right' ? 'film-reel-track-reverse' : 'film-reel-track';

        return (
          <div
            key={cat.key}
            style={{
              padding: '4rem 0',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <div className="container-cinema" style={{ marginBottom: 26 }}>
              <RevealOnScroll>
                <div
                  className="font-mono-film"
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.24em',
                    color: '#EBD5B3',
                    marginBottom: 8,
                  }}
                >
                  {cat.code}
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <h2
                    className="font-display"
                    style={{
                      fontSize: 'clamp(2.2rem, 4.8vw, 3.8rem)',
                      lineHeight: 0.95,
                      color: '#ffffff',
                    }}
                  >
                    {cat.title}
                  </h2>
                  <p
                    className="font-serif-cinema"
                    style={{
                      fontSize: '1.28rem',
                      fontStyle: 'italic',
                      lineHeight: 1.5,
                      color: '#cccccc',
                    }}
                  >
                    {cat.quote}
                  </p>
                </div>
              </RevealOnScroll>
            </div>

            {/* Real 35mm Filmstrip Container with Top & Bottom Sprocket Holes */}
            <div
              style={{
                width: '100%',
                background: '#090909',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                padding: '10px 0',
                overflow: 'hidden',
              }}
            >
              <div className="film-sprockets" style={{ marginBottom: 10 }} />

              <div className={trackClass} style={{ gap: 14, paddingLeft: 14 }}>
                {[...photos, ...photos].map((photo, idx) => {
                  const code = frameLabel(cat.reelNum, idx % photos.length);
                  return (
                    <button
                      key={`${photo.id}-${idx}`}
                      onClick={() => onSelectPhoto(photo.id)}
                      style={{
                        flex: '0 0 auto',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        padding: 6,
                        border: '1px solid rgba(255,255,255,0.14)',
                        borderRadius: 6,
                        background: '#0e0e0e',
                        cursor: 'pointer',
                        transition: 'transform 0.28s ease, border-color 0.28s ease, filter 0.28s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.04)';
                        e.currentTarget.style.borderColor = 'rgba(235, 213, 179, 0.75)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)';
                      }}
                    >
                      <div
                        style={{
                          width: 'clamp(168px, 17vw, 220px)',
                          height: 'clamp(168px, 17vw, 220px)',
                          borderRadius: 4,
                          overflow: 'hidden',
                          background: '#050505',
                        }}
                      >
                        <img
                          src={assetUrl(photo.thumb)}
                          alt=""
                          loading="eager"
                          decoding="async"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      </div>
                      <span
                        className="font-mono-film"
                        style={{
                          marginTop: 6,
                          fontSize: 9,
                          letterSpacing: '0.18em',
                          color: '#8c8c8c',
                        }}
                      >
                        {code}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="film-sprockets" style={{ marginTop: 10 }} />
            </div>
          </div>
        );
      })}
    </section>
  );
}
