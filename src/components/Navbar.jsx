import React, { useEffect, useState } from 'react';
import { Film } from 'lucide-react';

const CHAPTERS = [
  { id: 'opening', label: '01 MOSAIC' },
  { id: 'vault', label: '02 REELS' },
  { id: 'videos', label: '03 SCREENING' },
  { id: 'cast', label: '04 CAST' },
  { id: 'credits', label: '05 CREDITS' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('opening');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = 'opening';
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= y) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="cinema-glass"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderLeft: 'none',
        borderRight: 'none',
        borderTop: 'none',
      }}
    >
      <div
        className="container-cinema"
        style={{
          height: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <a
          href="#opening"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            color: '#ffffff',
            flexShrink: 0,
          }}
        >
          <Film size={15} color="#EBD5B3" />
          <span
            className="font-mono-film"
            style={{ fontSize: 12, fontWeight: 500, letterSpacing: '0.2em' }}
          >
            PRATHAM // XIX
          </span>
        </a>

        {/* Chapter Progress Indicator */}
        <nav
          className="font-mono-film"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(10px, 2vw, 22px)',
            fontSize: 10,
            letterSpacing: '0.16em',
            overflowX: 'auto',
          }}
        >
          {CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                style={{
                  color: isActive ? '#EBD5B3' : '#7a7a7a',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  borderBottom: isActive
                    ? '1px solid #EBD5B3'
                    : '1px solid transparent',
                  paddingBottom: 2,
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
              >
                {ch.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
