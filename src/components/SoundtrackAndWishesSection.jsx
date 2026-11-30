import React, { useEffect, useRef, useState } from 'react';
import { Disc3, Play, Pause, Upload, Trash2, Plus, PenTool } from 'lucide-react';
import { fileToDataUrl } from '../utils/storage.js';

export default function SoundtrackAndWishesSection({
  soundtrack,
  wishes,
  editMode,
  onUpdateTrack,
  onAddTrack,
  onUpdateWish,
  onAddWish,
}) {
  const [playingTrackId, setPlayingTrackId] = useState(null);

  return (
    <>
      {/* SCENE 06: THE SOUNDTRACK (VINYL DECK) */}
      <section
        id="soundtrack"
        style={{
          padding: '5.5rem 0',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          background: '#060606',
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
                SCENE 06 // THE ORIGINAL MOTION PICTURE SOUNDTRACK
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                  lineHeight: 0.92,
                  color: '#ffffff',
                }}
              >
                HIS ANTHEMS.
                <br />
                PRESS PLAY.
              </h2>
            </div>

            {editMode && (
              <button
                onClick={onAddTrack}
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
                <Plus size={14} /> ADD VINYL TRACK
              </button>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
              gap: 20,
            }}
          >
            {soundtrack.map((track) => (
              <VinylTrackCard
                key={track.id}
                track={track}
                editMode={editMode}
                isPlaying={playingTrackId === track.id}
                onTogglePlay={() =>
                  setPlayingTrackId((cur) => (cur === track.id ? null : track.id))
                }
                onUpdate={(patch) => onUpdateTrack(track.id, patch)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 07: AUTOGRAPH & WISHES WALL */}
      <section
        id="wishes"
        style={{
          padding: '5.5rem 0',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          background: '#050505',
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
                SCENE 07 // THE AUTOGRAPH WALL
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                  lineHeight: 0.92,
                  color: '#ffffff',
                }}
              >
                19TH BIRTHDAY WISHES.
              </h2>
            </div>

            <button
              onClick={onAddWish}
              className="font-mono-film"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '11px 18px',
                background: 'transparent',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.35)',
                fontSize: 11,
                letterSpacing: '0.14em',
                cursor: 'pointer',
              }}
            >
              <PenTool size={13} /> SIGN THE WALL
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 16,
            }}
          >
            {wishes.map((w) => (
              <div
                key={w.id}
                style={{
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: '#090909',
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                {editMode ? (
                  <textarea
                    value={w.note}
                    onChange={(e) => onUpdateWish(w.id, { note: e.target.value })}
                    placeholder="Drop a quick 19th birthday wish or roast..."
                    rows={3}
                    className="font-serif-cinema"
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      color: '#f5f5f5',
                      fontSize: 19,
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
                      color: w.note ? '#f5f5f5' : '#4a4a4a',
                      lineHeight: 1.45,
                    }}
                  >
                    {w.note ? `“${w.note}”` : 'Blank autograph card...'}
                  </p>
                )}

                <div
                  style={{
                    borderTop: '1px solid rgba(255,255,255,0.08)',
                    paddingTop: 10,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  {editMode ? (
                    <input
                      type="text"
                      value={w.from}
                      onChange={(e) => onUpdateWish(w.id, { from: e.target.value })}
                      placeholder="YOUR NAME"
                      className="font-mono-film"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#a3a3a3',
                        fontSize: 10,
                        letterSpacing: '0.18em',
                        outline: 'none',
                      }}
                    />
                  ) : (
                    <span
                      className="font-mono-film"
                      style={{ fontSize: 10, letterSpacing: '0.18em', color: '#a3a3a3' }}
                    >
                      — {w.from.toUpperCase()}
                    </span>
                  )}
                  <span className="font-mono-film" style={{ fontSize: 9, color: '#525252' }}>
                    XIX
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function VinylTrackCard({ track, editMode, isPlaying, onTogglePlay, onUpdate }) {
  const audioRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) el.play().catch(() => {});
    else el.pause();
  }, [isPlaying]);

  const handleUpload = async (file) => {
    if (!file || !file.type.startsWith('audio/')) return;
    const dataUrl = await fileToDataUrl(file);
    onUpdate({
      audioDataUrl: dataUrl,
      title: track.title || file.name.replace(/\.[^/.]+$/, ''),
    });
  };

  return (
    <div
      style={{
        border: '1px solid rgba(255,255,255,0.15)',
        background: '#090909',
        padding: 22,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="font-mono-film" style={{ fontSize: 10, letterSpacing: '0.18em', color: '#737373' }}>
          {track.trackNo}
        </span>
        {track.audioDataUrl && editMode && (
          <button
            onClick={() => onUpdate({ audioDataUrl: null })}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#737373',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 9,
            }}
            className="font-mono-film"
          >
            <Trash2 size={11} /> CLEAR AUDIO
          </button>
        )}
      </div>

      {/* Vinyl + Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          className={isPlaying ? 'animate-vinyl' : ''}
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            background: 'radial-gradient(circle, #1a1a1a 22%, #050505 24%, #141414 60%, #050505 100%)',
          }}
        >
          <Disc3 size={26} color="#d4d4d4" />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          {editMode ? (
            <>
              <input
                type="text"
                value={track.title}
                onChange={(e) => onUpdate({ title: e.target.value })}
                placeholder="Song Title (e.g. Kun Faya Kun)"
                className="font-display"
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  color: '#ffffff',
                  fontSize: 22,
                  outline: 'none',
                }}
              />
              <input
                type="text"
                value={track.artist}
                onChange={(e) => onUpdate({ artist: e.target.value })}
                placeholder="ARTIST"
                className="font-mono-film"
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  color: '#8c8c8c',
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  marginTop: 4,
                  outline: 'none',
                }}
              />
            </>
          ) : (
            <>
              <div className="font-display" style={{ fontSize: 22, color: '#ffffff' }}>
                {track.title || 'UNTITLED TRACK'}
              </div>
              <div className="font-mono-film" style={{ fontSize: 10, color: '#8c8c8c', letterSpacing: '0.14em' }}>
                {track.artist || 'ARTIST PENDING'}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Why it's his track */}
      {editMode ? (
        <input
          type="text"
          value={track.why}
          onChange={(e) => onUpdate({ why: e.target.value })}
          placeholder="Why is this Pratham's anthem?"
          className="font-serif-cinema"
          style={{
            width: '100%',
            background: '#050505',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#d4d4d4',
            fontSize: 17,
            fontStyle: 'italic',
            padding: '8px 12px',
            outline: 'none',
          }}
        />
      ) : (
        <p className="font-serif-cinema" style={{ fontSize: 17, fontStyle: 'italic', color: '#a3a3a3' }}>
          {track.why || 'No liner notes yet.'}
        </p>
      )}

      {/* Play / Upload Audio */}
      {track.audioDataUrl ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <audio
            ref={audioRef}
            src={track.audioDataUrl}
            onEnded={() => isPlaying && onTogglePlay()}
          />
          <button
            onClick={onTogglePlay}
            className="font-mono-film"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '9px 16px',
              background: '#ffffff',
              color: '#050505',
              border: 'none',
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.15em',
              cursor: 'pointer',
            }}
          >
            {isPlaying ? <Pause size={12} fill="#050505" /> : <Play size={12} fill="#050505" />}
            {isPlaying ? 'PAUSE VINYL' : 'PLAY TRACK'}
          </button>
        </div>
      ) : (
        <button
          onClick={() => fileRef.current?.click()}
          className="font-mono-film"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '9px 14px',
            background: 'transparent',
            color: '#d4d4d4',
            border: '1px solid rgba(255,255,255,0.2)',
            fontSize: 10,
            letterSpacing: '0.14em',
            cursor: 'pointer',
            alignSelf: 'flex-start',
          }}
        >
          <Upload size={12} /> UPLOAD MP3 / AUDIO
        </button>
      )}

      <input
        ref={fileRef}
        type="file"
        accept="audio/*"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleUpload(f);
          e.target.value = '';
        }}
        style={{ display: 'none' }}
      />
    </div>
  );
}
