import React, { useEffect, useState } from 'react';
import { Mail, X } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl.js';

export default function LettersAndAudioSection({ castLetters }) {
  const [activeLetterId, setActiveLetterId] = useState(null);

  const featuredMembers = castLetters.filter((c) => c.featured);
  const siblingsAndBros = castLetters.filter((c) => !c.featured);
  const activeMember = castLetters.find((c) => c.id === activeLetterId) || null;

  return (
    <section
      id="cast"
      style={{
        padding: '5.5rem 0',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
        background: '#050505',
      }}
    >
      <div className="container-cinema">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
            marginBottom: 40,
          }}
        >
          <div>
            <div
              className="font-mono-film"
              style={{
                fontSize: 11,
                letterSpacing: '0.22em',
                color: '#7a7a7a',
                marginBottom: 10,
              }}
            >
              SCENE 03 // LETTERS &amp; VOICE NOTES
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                lineHeight: 0.92,
                color: '#ffffff',
              }}
            >
              THE CAST SPEAKS.
              <br />
              READ THE LETTERS.
            </h2>
          </div>

          <p
            className="font-serif-cinema"
            style={{
              fontSize: 19,
              fontStyle: 'italic',
              color: '#a3a3a3',
              maxWidth: 440,
              lineHeight: 1.4,
            }}
          >
            From your very own crazy cousin gang.
          </p>
        </div>

        {/* Featured Premiere Box Cards: Mumma & Papa Separately */}
        {featuredMembers.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 20,
              marginBottom: 28,
            }}
          >
            {featuredMembers.map((member) => (
              <CastCard
                key={member.id}
                member={member}
                featured
                onOpenLetter={() => setActiveLetterId(member.id)}
              />
            ))}
          </div>
        )}

        {/* Siblings & Bros Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 20,
          }}
        >
          {siblingsAndBros.map((member, idx) => (
            <CastCard
              key={member.id}
              index={idx}
              member={member}
              onOpenLetter={() => setActiveLetterId(member.id)}
            />
          ))}
        </div>
      </div>

      {/* Read-Only Letter Reader Cinema Modal */}
      {activeMember && (
        <LetterModal
          member={activeMember}
          onClose={() => setActiveLetterId(null)}
        />
      )}
    </section>
  );
}

function CastCard({
  member,
  index = 0,
  featured = false,
  onOpenLetter,
}) {
  const hasLetter = member.letter.trim().length > 0;
  const hasLetterImage = Boolean(member.letterImage);
  const tilt = featured ? 0 : index % 2 === 0 ? -0.8 : 0.8;

  return (
    <div
      style={{
        border: featured
          ? '1px solid rgba(235, 213, 179, 0.42)'
          : '1px solid rgba(255,255,255,0.16)',
        borderRadius: 6,
        background: featured
          ? 'linear-gradient(135deg, #0f0e0c 0%, #060606 100%)'
          : 'linear-gradient(160deg, #0d0d0d 0%, #080808 100%)',
        padding: featured ? '28px 30px' : '22px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 20,
        height: '100%',
        transform: `rotate(${tilt}deg)`,
        boxShadow: '0 14px 40px rgba(0,0,0,0.45)',
        transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'rotate(0deg) translateY(-3px)';
        e.currentTarget.style.borderColor = 'rgba(235, 213, 179, 0.55)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = `rotate(${tilt}deg)`;
        e.currentTarget.style.borderColor = featured
          ? 'rgba(235, 213, 179, 0.42)'
          : 'rgba(255,255,255,0.16)';
      }}
    >
      {/* Top Header */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div
          className="font-mono-film"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 10,
            letterSpacing: '0.18em',
            color: '#7a7a7a',
            marginBottom: 10,
          }}
        >
          <span>{member.role}</span>
          <span>LETTER</span>
        </div>

        <h3
          className="font-display"
          style={{
            fontSize: featured ? 'clamp(2.4rem, 4vw, 3.4rem)' : '2.2rem',
            lineHeight: 0.95,
            color: '#ffffff',
            marginBottom: 14,
          }}
        >
          {member.name.toUpperCase()}
        </h3>

        {/* Letter Preview */}
        <div
          onClick={onOpenLetter}
          style={{
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '16px 18px',
            cursor: 'pointer',
            minHeight: featured ? 105 : 96,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'rgba(255,255,255,0.02)',
            transition: 'border-color 0.2s ease',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              flexWrap: 'wrap',
            }}
          >
            {hasLetterImage && (
              <>
                <img
                  src={assetUrl(member.letterImage)}
                  alt="Handwritten letter from Mumma"
                  loading="eager"
                  decoding="async"
                  style={{
                    width: 84,
                    height: 'auto',
                    borderRadius: 4,
                    border: '1px solid rgba(235, 213, 179, 0.35)',
                    display: 'block',
                    flexShrink: 0,
                  }}
                />
                {!hasLetter && (
                  <p
                    className="font-serif-cinema"
                    style={{
                      flex: 1,
                      minWidth: 160,
                      fontSize: 18,
                      fontStyle: 'italic',
                      lineHeight: 1.45,
                      color: '#e5e5e5',
                    }}
                  >
                    “Happy Birthday Pratham...”
                    <br />
                    <span style={{ fontSize: 15, color: '#a3a3a3' }}>
                      Handwritten letter from Mumma
                    </span>
                  </p>
                )}
              </>
            )}

            {hasLetter && (
              <p
                className="font-serif-cinema"
                style={{
                  flex: 1,
                  minWidth: 200,
                  fontSize: 18,
                  lineHeight: 1.45,
                  color: '#e5e5e5',
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                “{member.letter}”
              </p>
            )}
          </div>

          <div
            className="font-mono-film"
            style={{
              marginTop: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 10,
              letterSpacing: '0.16em',
              color: '#ffffff',
            }}
          >
            <Mail size={12} />
            OPEN FULL LETTER →
          </div>
        </div>
      </div>
    </div>
  );
}

function LetterModal({ member, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9993,
        background: 'rgba(4,4,4,0.92)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="reveal-up"
        style={{
          width: '100%',
          maxWidth: 740,
          maxHeight: '88vh',
          overflowY: 'auto',
          background: '#0a0a0a',
          border: '1px solid rgba(255,255,255,0.28)',
          padding: 'clamp(24px, 4vw, 44px)',
          position: 'relative',
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
            paddingBottom: 16,
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div>
            <div
              className="font-mono-film"
              style={{ fontSize: 10, letterSpacing: '0.2em', color: '#7a7a7a', marginBottom: 4 }}
            >
              {member.role} // {member.sceneTag}
            </div>
            <h3 className="font-display" style={{ fontSize: 38, lineHeight: 1, color: '#fff' }}>
              FROM {member.name.toUpperCase()}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close letter"
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              width: 34,
              height: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {member.letterImage && (
            <img
              src={assetUrl(member.letterImage)}
              alt="Handwritten birthday letter from Mumma"
              loading="eager"
              decoding="async"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: 4,
                border: '1px solid rgba(235, 213, 179, 0.25)',
              }}
            />
          )}

          {member.letter && (
            <p
              className="font-serif-cinema"
              style={{
                fontSize: 23,
                lineHeight: 1.65,
                color: '#f2f2f2',
                whiteSpace: 'pre-wrap',
              }}
            >
              {member.letter}
            </p>
          )}

          <div
            className="font-serif-cinema"
            style={{
              marginTop: 4,
              fontSize: 22,
              fontStyle: 'italic',
              color: '#b3b3b3',
              textAlign: 'right',
            }}
          >
            — {member.signOff}
          </div>
        </div>
      </div>
    </div>
  );
}
