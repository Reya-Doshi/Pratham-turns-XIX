import React, { useEffect, useState } from 'react';
import { Film, Play, Volume2 } from 'lucide-react';
import {
  playClockTick,
  playShutterClick,
  playSwoosh,
  unlockAudio,
} from '../utils/soundEffects.js';

export default function FilmLeaderIntro({ onEnter }) {
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(5);
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);

  const handleBeginCountdown = () => {
    unlockAudio();
    playClockTick(true);
    setStarted(true);
  };

  useEffect(() => {
    if (!started) return;
    if (count > 1) {
      const t = setTimeout(() => {
        playClockTick(count - 1 === 1);
        setCount((c) => c - 1);
      }, 800);
      return () => clearTimeout(t);
    } else {
      const t1 = setTimeout(() => {
        playSwoosh();
      }, 650);
      const t2 = setTimeout(() => {
        setReady(true);
      }, 950);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [started, count]);

  const handleExit = () => {
    unlockAudio();
    playShutterClick();
    setExiting(true);
    setTimeout(() => onEnter(), 820);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: exiting ? 'transparent' : '#040404',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        pointerEvents: 'auto',
      }}
      className="projector-flicker"
    >
      {/* Exit Curtain Swish Split (Top & Bottom Black Sliders) */}
      {exiting && (
        <>
          <div
            className="swish-curtain-top"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              height: '50vh',
              background: '#040404',
              borderBottom: '2px solid rgba(255,255,255,0.4)',
              zIndex: 10006,
            }}
          />
          <div
            className="swish-curtain-bottom"
            style={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50vh',
              background: '#040404',
              borderTop: '2px solid rgba(255,255,255,0.4)',
              zIndex: 10006,
            }}
          />
        </>
      )}

      {!exiting && (
        <>
          {/* Top & Bottom 35mm Sprocket Strips */}
          <div
            className="film-sprockets"
            style={{ position: 'absolute', top: 14, left: 0, right: 0 }}
          />
          <div
            className="film-sprockets"
            style={{ position: 'absolute', bottom: 14, left: 0, right: 0 }}
          />

          {/* Skip button */}
          <button
            onClick={handleExit}
            className="font-mono-film"
            style={{
              position: 'absolute',
              top: 38,
              right: 28,
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#a3a3a3',
              padding: '6px 14px',
              fontSize: '11px',
              letterSpacing: '0.16em',
              cursor: 'pointer',
              zIndex: 3,
            }}
          >
            SKIP LEADER →
          </button>

          {/* Crosshair Lines */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                width: '100%',
                height: '1px',
                background: 'rgba(255,255,255,0.08)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                height: '100%',
                width: '1px',
                background: 'rgba(255,255,255,0.08)',
              }}
            />
          </div>

          {!started ? (
            <div style={{ textAlign: 'center', zIndex: 2, padding: '0 24px' }}>
              <div
                className="font-mono-film"
                style={{
                  fontSize: 11,
                  letterSpacing: '0.26em',
                  color: '#EBD5B3',
                  marginBottom: 18,
                }}
              >
                PRATHAM // CHAPTER XIX
              </div>
              <button
                onClick={handleBeginCountdown}
                className="font-mono-film"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'rgba(235, 213, 179, 0.14)',
                  color: '#EBD5B3',
                  border: '1px solid rgba(235, 213, 179, 0.45)',
                  borderRadius: 9999,
                  backdropFilter: 'blur(8px)',
                  padding: '15px 34px',
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  cursor: 'pointer',
                  boxShadow: '0 0 40px rgba(235, 213, 179, 0.15)',
                }}
              >
                <Volume2 size={15} />
                CLICK TO START
              </button>
            </div>
          ) : !ready ? (
            <div
              style={{
                position: 'relative',
                width: 260,
                height: 260,
                borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.55)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 80px rgba(255,255,255,0.07)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 18,
                  borderRadius: '50%',
                  border: '1px dashed rgba(255,255,255,0.3)',
                }}
              />
              <div
                className="animate-radar"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  background:
                    'conic-gradient(from 0deg, rgba(255,255,255,0.22) 0deg, transparent 55deg, transparent 360deg)',
                }}
              />
              <span
                className="font-display"
                style={{
                  fontSize: '7.5rem',
                  lineHeight: 1,
                  color: '#ffffff',
                  zIndex: 2,
                }}
              >
                {count}
              </span>
            </div>
          ) : (
            <div
              className="reveal-up"
              style={{
                position: 'relative',
                textAlign: 'center',
                padding: '0 24px',
                zIndex: 2,
              }}
            >
              <div
                className="font-mono-film"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 11,
                  letterSpacing: '0.28em',
                  color: '#EBD5B3',
                  marginBottom: 16,
                }}
              >
                <Film size={14} />
                CHAPTER XIX // FEATURE PRESENTATION
              </div>
              <h1
                className="font-display"
                style={{
                  fontSize: 'clamp(3.6rem, 10vw, 7.5rem)',
                  lineHeight: 0.9,
                  letterSpacing: '0.04em',
                  color: '#ffffff',
                  marginBottom: 28,
                }}
              >
                PRATHAM TURNS <span style={{ color: '#EBD5B3' }}>19</span>
              </h1>
              <button
                onClick={handleExit}
                className="font-mono-film"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  background: '#EBD5B3',
                  color: '#050505',
                  border: 'none',
                  padding: '15px 34px',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <Play size={14} fill="#050505" />
                ENTER SCREENING
              </button>
            </div>
          )}

          <div
            className="font-mono-film"
            style={{
              position: 'absolute',
              bottom: 36,
              fontSize: 10,
              letterSpacing: '0.25em',
              color: '#525252',
            }}
          >
            REEL XIX • BLACK &amp; WHITE EDITION
          </div>
        </>
      )}
    </div>
  );
}
