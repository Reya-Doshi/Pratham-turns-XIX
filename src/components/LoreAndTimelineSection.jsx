import React from 'react';
import { Clapperboard, Plus, Sparkles } from 'lucide-react';

export default function LoreAndTimelineSection({
  loreCards,
  timeline,
  editMode,
  onUpdateLore,
  onAddLore,
  onUpdateTimeline,
}) {
  return (
    <>
      {/* SCENE 04: CHARACTER DOSSIER / THE RECEIPTS */}
      <section
        id="lore"
        style={{
          padding: '5.5rem 0',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          background: '#070707',
        }}
      >
        <div className="container-cinema">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 20,
              marginBottom: 38,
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
                SCENE 04 // CHARACTER DOSSIER &amp; INSIDE JOKES
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                  lineHeight: 0.92,
                  color: '#ffffff',
                }}
              >
                THE PRATHAM LORE.
                <br />
                OFFICIAL RECEIPTS.
              </h2>
            </div>

            {editMode && (
              <button
                onClick={onAddLore}
                className="font-mono-film"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '11px 18px',
                  background: '#ffffff',
                  color: '#050505',
                  border: 'none',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  cursor: 'pointer',
                }}
              >
                <Plus size={14} /> ADD EXHIBIT
              </button>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
              gap: 18,
            }}
          >
            {loreCards.map((card) => (
              <div
                key={card.id}
                className={!card.answer ? 'empty-canvas-grid' : ''}
                style={{
                  border: '1px solid rgba(255,255,255,0.15)',
                  background: card.answer ? '#0b0b0b' : '#050505',
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                  minHeight: 190,
                }}
              >
                <div>
                  <div
                    className="font-mono-film"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 9,
                      letterSpacing: '0.2em',
                      color: '#737373',
                      marginBottom: 8,
                    }}
                  >
                    <span>{card.tag}</span>
                    <span>CLASSIFIED // XIX</span>
                  </div>

                  {editMode ? (
                    <input
                      type="text"
                      value={card.prompt}
                      onChange={(e) => onUpdateLore(card.id, { prompt: e.target.value })}
                      className="font-display"
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        color: '#ffffff',
                        fontSize: 24,
                        letterSpacing: '0.05em',
                        outline: 'none',
                        marginBottom: 10,
                      }}
                    />
                  ) : (
                    <h3
                      className="font-display"
                      style={{ fontSize: 24, color: '#ffffff', marginBottom: 10 }}
                    >
                      {card.prompt}
                    </h3>
                  )}

                  {editMode ? (
                    <textarea
                      value={card.answer}
                      onChange={(e) => onUpdateLore(card.id, { answer: e.target.value })}
                      placeholder="Drop the funniest answer, roast, or iconic fact here..."
                      rows={3}
                      className="font-serif-cinema"
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        color: '#e5e5e5',
                        fontSize: 18,
                        fontStyle: 'italic',
                        lineHeight: 1.45,
                        outline: 'none',
                        resize: 'none',
                      }}
                    />
                  ) : (
                    <p
                      className="font-serif-cinema"
                      style={{
                        fontSize: 19,
                        fontStyle: 'italic',
                        lineHeight: 1.45,
                        color: card.answer ? '#e5e5e5' : '#525252',
                      }}
                    >
                      {card.answer || 'Blank exhibit — waiting for someone to spill the tea.'}
                    </p>
                  )}
                </div>

                {editMode ? (
                  <input
                    type="text"
                    value={card.author}
                    onChange={(e) => onUpdateLore(card.id, { author: e.target.value })}
                    placeholder="— SUBMITTED BY (NAME)"
                    className="font-mono-film"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      borderTop: '1px solid rgba(255,255,255,0.08)',
                      paddingTop: 8,
                      color: '#8c8c8c',
                      fontSize: 10,
                      letterSpacing: '0.14em',
                      outline: 'none',
                    }}
                  />
                ) : (
                  card.author && (
                    <div
                      className="font-mono-film"
                      style={{
                        borderTop: '1px solid rgba(255,255,255,0.08)',
                        paddingTop: 8,
                        color: '#8c8c8c',
                        fontSize: 10,
                        letterSpacing: '0.14em',
                      }}
                    >
                      — {card.author.toUpperCase()}
                    </div>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 05: 19 YEARS IN CHAPTERS (TIMELINE) */}
      <section
        id="timeline"
        style={{
          padding: '5.5rem 0',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          background: '#050505',
        }}
      >
        <div className="container-cinema">
          <div style={{ marginBottom: 40 }}>
            <div
              className="font-mono-film"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 11,
                letterSpacing: '0.22em',
                color: '#7a7a7a',
                marginBottom: 10,
              }}
            >
              <Clapperboard size={13} />
              SCENE 05 // 19 YEARS IN CHAPTERS
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                lineHeight: 0.92,
                color: '#ffffff',
              }}
            >
              THE TIMELINE REEL.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 16,
            }}
          >
            {timeline.map((item, idx) => (
              <div
                key={item.id}
                style={{
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: '#090909',
                  padding: 20,
                  position: 'relative',
                }}
              >
                <div
                  className="font-mono-film"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 10,
                    letterSpacing: '0.18em',
                    color: idx === timeline.length - 1 ? '#ffffff' : '#737373',
                    marginBottom: 8,
                  }}
                >
                  <span>{item.era}</span>
                  <span>CH. 0{idx + 1}</span>
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: 26,
                    color: '#ffffff',
                    marginBottom: 10,
                    letterSpacing: '0.05em',
                  }}
                >
                  {item.title}
                </h3>

                {editMode ? (
                  <textarea
                    value={item.memory}
                    onChange={(e) => onUpdateTimeline(item.id, { memory: e.target.value })}
                    placeholder="Write a 1-line memory or milestone from this age..."
                    rows={3}
                    className="font-serif-cinema"
                    style={{
                      width: '100%',
                      background: '#050505',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#e5e5e5',
                      fontSize: 17,
                      fontStyle: 'italic',
                      padding: 10,
                      outline: 'none',
                      resize: 'none',
                    }}
                  />
                ) : (
                  <p
                    className="font-serif-cinema"
                    style={{
                      fontSize: 18,
                      fontStyle: 'italic',
                      color: item.memory ? '#d4d4d4' : '#4a4a4a',
                      lineHeight: 1.45,
                    }}
                  >
                    {item.memory || 'Milestone canvas blank...'}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
