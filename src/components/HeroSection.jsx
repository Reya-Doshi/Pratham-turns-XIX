import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';
import FlipPhotomosaic from './FlipPhotomosaic.jsx';
import ChampagneBulbs from './ChampagneBulbs.jsx';
import { playFlipWhoosh, unlockAudio } from '../utils/soundEffects.js';

export default function HeroSection() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section
      id="opening"
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0.25rem 0 1.25rem',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
        overflow: 'hidden',
        background: 'transparent',
      }}
    >
      {/* Champagne Glowing Bulbs on Top */}
      <ChampagneBulbs count={28} />

      {/* Full-Width Straight Title Across the Top */}
      <div
        style={{
          width: '100%',
          padding: '0 clamp(1rem, 3vw, 2.5rem)',
          marginBottom: '0.45rem',
        }}
      >
        <h1
          className="font-display"
          style={{
            width: '100%',
            textAlign: 'center',
            fontSize: 'clamp(2.8rem, 9.6vw, 8.8rem)',
            lineHeight: 0.85,
            letterSpacing: '0.025em',
            color: '#f5f5f5',
            whiteSpace: 'nowrap',
          }}
        >
          PRATHAM TURNS{' '}
          <span
            style={{
              color: '#EBD5B3',
              textShadow: '0 0 36px rgba(235, 213, 179, 0.28)',
            }}
          >
            19
          </span>
        </h1>
      </div>

      {/* Main Centerpiece: Full-Width True Photomosaic (No Break on Scroll) */}
      <div
        style={{
          width: '100%',
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <FlipPhotomosaic flipped={flipped} width="100%" />

        {/* Emotional Pro-Max Hinglish Dedication Quote */}
        <p
          className="font-serif-cinema"
          style={{
            marginTop: 14,
            padding: '0 1rem',
            textAlign: 'center',
            maxWidth: 780,
            fontSize: 'clamp(1.12rem, 1.75vw, 1.45rem)',
            fontStyle: 'italic',
            lineHeight: 1.6,
            color: '#ececec',
          }}
        >
          “19 saal ka ho gaya tu, par dimaag aaj bhi wahi bachpana, wahi masti aur full-on pagalpan. Par sach bolu toh — tere bina sab adhura lagta hai. Ab mat rona ki tere koi picture nahi hai!”
        </p>

        <div style={{ marginTop: 14 }}>
          <button
            onClick={() => {
              unlockAudio();
              playFlipWhoosh();
              setFlipped((f) => !f);
            }}
            className="font-mono-film"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              background: 'rgba(235, 213, 179, 0.14)',
              color: '#EBD5B3',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '9999px',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              padding: '11px 26px',
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: '0.18em',
              cursor: 'pointer',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.45)',
              transition: 'transform 0.25s ease, background 0.25s ease, border-color 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.04)';
              e.currentTarget.style.background = 'rgba(235, 213, 179, 0.24)';
              e.currentTarget.style.borderColor = 'rgba(235, 213, 179, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.background = 'rgba(235, 213, 179, 0.14)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
            }}
          >
            <RotateCw size={13} />
            {flipped ? 'FLIP BACK TO 19 YO' : 'FLIP TO SMALL PRATHAM'}
          </button>
        </div>
      </div>
    </section>
  );
}
