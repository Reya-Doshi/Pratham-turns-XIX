import React from 'react';

export default function ChampagneBulbs({ count = 26 }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        padding: '0 clamp(0.75rem, 2.5vw, 2rem)',
        marginBottom: '0.25rem',
        pointerEvents: 'none',
        position: 'relative',
      }}
    >
      {/* Subtle wire */}
      <div
        style={{
          position: 'absolute',
          top: 2,
          left: 0,
          right: 0,
          height: 1,
          background: 'rgba(235, 213, 179, 0.22)',
        }}
      />
      {Array.from({ length: count }).map((_, i) => {
        const delay = `${(i % 5) * 0.45}s`;
        return (
          <div
            key={i}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 2,
                height: 6,
                background: 'rgba(235, 213, 179, 0.35)',
              }}
            />
            <div
              className="champagne-bulb"
              style={{
                width: 8,
                height: 11,
                borderRadius: '50% 50% 45% 45%',
                background:
                  'radial-gradient(circle at 40% 35%, #fff9ed 0%, #ebd5b3 55%, #b8955c 100%)',
                boxShadow:
                  '0 0 12px rgba(235, 213, 179, 0.85), 0 0 26px rgba(235, 213, 179, 0.4)',
                animationDelay: delay,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
