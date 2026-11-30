import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';

export default function EndCreditsSection({ onReplayIntro }) {
  const [celebrating, setCelebrating] = useState(false);

  const triggerCelebration = () => {
    setCelebrating(true);
    setTimeout(() => setCelebrating(false), 3800);
  };

  return (
    <section
      id="credits"
      style={{
        padding: '6.5rem 0 5rem',
        background: '#040404',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Monochrome Confetti / Film Sparkle Shower */}
      {celebrating &&
        Array.from({ length: 42 }).map((_, i) => {
          const left = `${(i * 19) % 100}%`;
          const duration = `${2.2 + (i % 5) * 0.45}s`;
          const delay = `${(i % 7) * 0.12}s`;
          const size = 4 + (i % 4) * 2;
          return (
            <div
              key={i}
              className="sparkle-particle"
              style={{
                left,
                width: size,
                height: i % 2 === 0 ? size : size * 2.2,
                background: i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#a3a3a3' : '#525252',
                animationDuration: duration,
                animationDelay: delay,
              }}
            />
          );
        })}

      <div className="container-cinema" style={{ maxWidth: 820 }}>
        <div
          className="font-mono-film"
          style={{
            fontSize: 11,
            letterSpacing: '0.28em',
            color: '#737373',
            marginBottom: 24,
          }}
        >
          SCENE 04 // THE END CREDITS
        </div>

        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(3.2rem, 8vw, 6.2rem)',
            lineHeight: 0.9,
            color: '#ffffff',
            marginBottom: 42,
          }}
        >
          HAPPY 19TH, PRATHAM.
        </h2>

        {/* Credits Block */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            marginBottom: 48,
            padding: '32px 20px',
            borderTop: '1px solid rgba(255,255,255,0.14)',
            borderBottom: '1px solid rgba(255,255,255,0.14)',
          }}
        >
          <CreditRow role="STARRING" name="PRATHAM — CHAPTER XIX" />
          <CreditRow role="EXECUTIVE PRODUCERS" name="MUMMA & PAPA" />
          <CreditRow
            role="CO-STARRING"
            name="MUSU • KUSHBOO • VINEET • REYA • KUNAL • RISHI"
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 }}>
          <button
            onClick={triggerCelebration}
            className="font-mono-film"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              background: '#ffffff',
              color: '#050505',
              border: 'none',
              padding: '15px 30px',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.18em',
              cursor: 'pointer',
            }}
          >
            <Sparkles size={14} />
            {celebrating ? 'CELEBRATING XIX ★' : 'ROLL CREDITS & CELEBRATE'}
          </button>

          <button
            onClick={onReplayIntro}
            className="font-mono-film"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'transparent',
              color: '#a3a3a3',
              border: '1px solid rgba(255,255,255,0.22)',
              padding: '15px 24px',
              fontSize: 11,
              letterSpacing: '0.16em',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={13} />
            REPLAY FILM LEADER
          </button>
        </div>

        <div
          className="font-mono-film"
          style={{
            marginTop: 52,
            fontSize: 10,
            letterSpacing: '0.22em',
            color: '#4a4a4a',
          }}
        >
          FIN // PRATHAM TURNS 19 • MADE WITH LOVE
        </div>
      </div>
    </section>
  );
}

function CreditRow({ role, name }) {
  return (
    <div>
      <div
        className="font-mono-film"
        style={{ fontSize: 10, letterSpacing: '0.24em', color: '#737373', marginBottom: 4 }}
      >
        {role}
      </div>
      <div
        className="font-serif-cinema"
        style={{ fontSize: 22, letterSpacing: '0.04em', color: '#f5f5f5' }}
      >
        {name}
      </div>
    </div>
  );
}
