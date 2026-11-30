import React, { useRef, useState } from 'react';
import {
  Plus,
  ImagePlus,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Film,
  LayoutGrid,
  GalleryHorizontal,
} from 'lucide-react';
import { fileToDataUrl } from '../utils/storage.js';

export default function AlbumReelsSection({
  albums,
  editMode,
  onUpdateFrame,
  onAddFrame,
  onRemoveFrame,
  onAddAlbum,
}) {
  const [activeAlbumId, setActiveAlbumId] = useState(albums[0]?.id || '');
  const [viewMode, setViewMode] = useState('reel'); // 'reel' | 'grid'
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showColorInLightbox, setShowColorInLightbox] = useState(false);

  const activeAlbum =
    albums.find((a) => a.id === activeAlbumId) || albums[0];

  const handleFileUpload = async (albumId, frameId, file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await fileToDataUrl(file);
    onUpdateFrame(albumId, frameId, { src: dataUrl });
  };

  const handleCreateAlbum = () => {
    const num = String(albums.length + 1).padStart(2, '0');
    const newId = `reel-${Date.now()}`;
    onAddAlbum({
      id: newId,
      reelNumber: `REEL ${num}`,
      title: `BONUS REEL ${num}`,
      subtitle: 'CUSTOM ALBUM — READY FOR FRAMES',
      note: 'Another chapter of Pratham.',
      frames: [
        { id: `${newId}-1`, code: `${num}A`, aspect: 'portrait', src: null, caption: '', year: '' },
        { id: `${newId}-2`, code: `${num}B`, aspect: 'square', src: null, caption: '', year: '' },
        { id: `${newId}-3`, code: `${num}C`, aspect: 'landscape', src: null, caption: '', year: '' },
      ],
    });
    setActiveAlbumId(newId);
  };

  const populatedFrames = activeAlbum
    ? activeAlbum.frames
        .map((f, idx) => ({ ...f, originalIndex: idx }))
        .filter((f) => Boolean(f.src))
    : [];

  return (
    <section
      id="reels"
      style={{
        padding: '5.5rem 0',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
        background: '#060606',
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
            marginBottom: 36,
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
              SCENE 02 // THE ARCHIVE &amp; PHOTO DUMP
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                lineHeight: 0.92,
                color: '#ffffff',
              }}
            >
              DIFFERENT ALBUMS.
              <br />
              ONE MAIN CHARACTER.
            </h2>
          </div>

          <p
            className="font-serif-cinema"
            style={{
              fontSize: 19,
              fontStyle: 'italic',
              color: '#a3a3a3',
              maxWidth: 420,
              lineHeight: 1.4,
            }}
          >
            Select a reel below. Click or drag-and-drop any photo onto a blank 35mm frame to expose it.
          </p>
        </div>

        {/* Reel Selector Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 28,
            alignItems: 'center',
          }}
        >
          {albums.map((album) => {
            const active = album.id === activeAlbum?.id;
            const exposedCount = album.frames.filter((f) => Boolean(f.src)).length;
            return (
              <button
                key={album.id}
                onClick={() => {
                  setActiveAlbumId(album.id);
                  setLightboxIndex(null);
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  padding: '12px 18px',
                  cursor: 'pointer',
                  background: active ? '#ffffff' : '#0c0c0c',
                  color: active ? '#050505' : '#e5e5e5',
                  border: active
                    ? '1px solid #ffffff'
                    : '1px solid rgba(255,255,255,0.15)',
                  transition: 'all 0.2s ease',
                  minWidth: 168,
                }}
              >
                <span
                  className="font-mono-film"
                  style={{
                    fontSize: 9,
                    letterSpacing: '0.18em',
                    opacity: active ? 0.7 : 0.55,
                    marginBottom: 4,
                  }}
                >
                  {album.reelNumber} • {exposedCount}/{album.frames.length}
                </span>
                <span
                  className="font-display"
                  style={{ fontSize: 20, letterSpacing: '0.06em', lineHeight: 1 }}
                >
                  {album.title}
                </span>
              </button>
            );
          })}

          {editMode && (
            <button
              onClick={handleCreateAlbum}
              className="font-mono-film"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '16px 18px',
                background: 'transparent',
                color: '#a3a3a3',
                border: '1px dashed rgba(255,255,255,0.28)',
                fontSize: 11,
                letterSpacing: '0.14em',
                cursor: 'pointer',
              }}
            >
              <Plus size={14} /> NEW ALBUM
            </button>
          )}
        </div>

        {/* Active Reel Contact Sheet Container */}
        {activeAlbum && (
          <div
            style={{
              border: '1px solid rgba(255,255,255,0.16)',
              background: '#090909',
            }}
          >
            {/* Top Sprocket Strip */}
            <div className="film-sprockets" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }} />

            {/* Reel Info Bar */}
            <div
              style={{
                padding: '22px 24px',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <div>
                <div
                  className="font-mono-film"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 10,
                    letterSpacing: '0.2em',
                    color: '#8c8c8c',
                    marginBottom: 6,
                  }}
                >
                  <Film size={12} />
                  {activeAlbum.reelNumber} // {activeAlbum.subtitle}
                </div>
                <p
                  className="font-serif-cinema"
                  style={{ fontSize: 20, fontStyle: 'italic', color: '#d4d4d4' }}
                >
                  {activeAlbum.note}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    display: 'inline-flex',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  <button
                    onClick={() => setViewMode('reel')}
                    className="font-mono-film"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 13px',
                      background: viewMode === 'reel' ? '#ffffff' : 'transparent',
                      color: viewMode === 'reel' ? '#050505' : '#a3a3a3',
                      border: 'none',
                      fontSize: 10,
                      letterSpacing: '0.14em',
                      cursor: 'pointer',
                    }}
                  >
                    <GalleryHorizontal size={13} /> 35MM REEL
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className="font-mono-film"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 13px',
                      background: viewMode === 'grid' ? '#ffffff' : 'transparent',
                      color: viewMode === 'grid' ? '#050505' : '#a3a3a3',
                      border: 'none',
                      fontSize: 10,
                      letterSpacing: '0.14em',
                      cursor: 'pointer',
                    }}
                  >
                    <LayoutGrid size={13} /> CONTACT SHEET
                  </button>
                </div>

                {editMode && (
                  <button
                    onClick={() => onAddFrame(activeAlbum.id)}
                    className="font-mono-film"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 16px',
                      background: '#ffffff',
                      color: '#050505',
                      border: 'none',
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      cursor: 'pointer',
                    }}
                  >
                    <Plus size={14} /> ADD BLANK FRAME
                  </button>
                )}
              </div>
            </div>

            {/* Frames Display: 35mm Rolling Film Reel OR Contact Sheet Grid */}
            {viewMode === 'reel' ? (
              <div style={{ overflow: 'hidden', padding: '26px 0', background: '#050505' }}>
                <div className="film-reel-track" style={{ gap: 20, paddingLeft: 20 }}>
                  {[0, 1].map((dup) => (
                    <div key={dup} style={{ display: 'flex', gap: 20 }}>
                      {activeAlbum.frames.map((frame, index) => (
                        <div key={`${dup}-${frame.id}`} style={{ width: 280, flexShrink: 0 }}>
                          <FilmFrameCard
                            frame={frame}
                            editMode={editMode}
                            onUpload={(file) => handleFileUpload(activeAlbum.id, frame.id, file)}
                            onUpdate={(patch) => onUpdateFrame(activeAlbum.id, frame.id, patch)}
                            onRemove={() => onRemoveFrame(activeAlbum.id, frame.id)}
                            onOpenLightbox={() => {
                              if (frame.src) {
                                setShowColorInLightbox(false);
                                setLightboxIndex(index);
                              }
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div
                  className="font-mono-film"
                  style={{
                    textAlign: 'center',
                    fontSize: 9,
                    letterSpacing: '0.2em',
                    color: '#525252',
                    marginTop: 14,
                  }}
                >
                  HOVER REEL TO PAUSE • CLICK ANY FRAME TO EXPOSE OR EXPAND
                </div>
              </div>
            ) : (
              <div
                style={{
                  padding: 24,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                  gap: 20,
                }}
              >
                {activeAlbum.frames.map((frame, index) => (
                  <FilmFrameCard
                    key={frame.id}
                    frame={frame}
                    editMode={editMode}
                    onUpload={(file) => handleFileUpload(activeAlbum.id, frame.id, file)}
                    onUpdate={(patch) => onUpdateFrame(activeAlbum.id, frame.id, patch)}
                    onRemove={() => onRemoveFrame(activeAlbum.id, frame.id)}
                    onOpenLightbox={() => {
                      if (frame.src) {
                        setShowColorInLightbox(false);
                        setLightboxIndex(index);
                      }
                    }}
                  />
                ))}
              </div>
            )}

            {/* Bottom Sprocket Strip */}
            <div className="film-sprockets" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }} />
          </div>
        )}
      </div>

      {/* Full-Screen Cinema Lightbox */}
      {lightboxIndex !== null && activeAlbum?.frames[lightboxIndex]?.src && (
        <div
          onClick={() => setLightboxIndex(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9992,
            background: 'rgba(4,4,4,0.95)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 24,
          }}
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              maxWidth: 1200,
              width: '100%',
              margin: '0 auto',
            }}
          >
            <div className="font-mono-film" style={{ fontSize: 11, letterSpacing: '0.2em', color: '#a3a3a3' }}>
              {activeAlbum.reelNumber} // FRAME {activeAlbum.frames[lightboxIndex].code}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                onClick={() => setShowColorInLightbox((c) => !c)}
                className="font-mono-film"
                style={{
                  padding: '6px 12px',
                  background: showColorInLightbox ? '#fff' : 'transparent',
                  color: showColorInLightbox ? '#050505' : '#d4d4d4',
                  border: '1px solid rgba(255,255,255,0.28)',
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  cursor: 'pointer',
                }}
              >
                {showColorInLightbox ? 'ORIGINAL COLOR' : 'B&W 35MM'}
              </button>
              <button
                onClick={() => setLightboxIndex(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.25)',
                  color: '#fff',
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Center Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              maxWidth: 1100,
              width: '100%',
              margin: '16px auto',
            }}
          >
            {populatedFrames.length > 1 && (
              <button
                onClick={() => {
                  const pos = populatedFrames.findIndex((p) => p.originalIndex === lightboxIndex);
                  const prev = populatedFrames[(pos - 1 + populatedFrames.length) % populatedFrames.length];
                  setLightboxIndex(prev.originalIndex);
                }}
                style={lightboxNavBtn('left')}
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <img
              src={activeAlbum.frames[lightboxIndex].src}
              alt={activeAlbum.frames[lightboxIndex].caption || 'Pratham'}
              style={{
                maxHeight: '72vh',
                maxWidth: '90%',
                objectFit: 'contain',
                border: '1px solid rgba(255,255,255,0.2)',
                filter: showColorInLightbox ? 'none' : 'grayscale(100%) contrast(1.12)',
              }}
            />

            {populatedFrames.length > 1 && (
              <button
                onClick={() => {
                  const pos = populatedFrames.findIndex((p) => p.originalIndex === lightboxIndex);
                  const next = populatedFrames[(pos + 1) % populatedFrames.length];
                  setLightboxIndex(next.originalIndex);
                }}
                style={lightboxNavBtn('right')}
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          {/* Caption Footer */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}
          >
            <p className="font-serif-cinema" style={{ fontSize: 22, fontStyle: 'italic', color: '#f5f5f5' }}>
              {activeAlbum.frames[lightboxIndex].caption || 'Untitled 35mm Frame'}
            </p>
            {activeAlbum.frames[lightboxIndex].year && (
              <span
                className="font-mono-film"
                style={{ fontSize: 10, letterSpacing: '0.2em', color: '#7a7a7a' }}
              >
                {activeAlbum.frames[lightboxIndex].year}
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function FilmFrameCard({ frame, editMode, onUpload, onUpdate, onRemove, onOpenLightbox }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onUpload(file);
  };

  return (
    <div
      style={{
        border: dragOver
          ? '1px solid #ffffff'
          : '1px solid rgba(255,255,255,0.14)',
        background: '#050505',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.2s ease',
      }}
    >
      {/* Top Frame Metadata Strip */}
      <div
        className="font-mono-film"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 12px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          fontSize: 10,
          letterSpacing: '0.16em',
          color: '#737373',
        }}
      >
        <span>35MM // {frame.code}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {frame.src && editMode && (
            <button
              onClick={() => onUpdate({ src: null })}
              title="Clear Photo"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#8c8c8c',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Trash2 size={12} />
            </button>
          )}
          {editMode && (
            <button
              onClick={onRemove}
              title="Delete Frame Slot"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#525252',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Frame Canvas / Photo Area */}
      <div
        onClick={() => {
          if (frame.src) {
            onOpenLightbox();
          } else {
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={!frame.src ? 'empty-canvas-grid' : ''}
        style={{
          position: 'relative',
          aspectRatio: '4 / 5',
          overflow: 'hidden',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {frame.src ? (
          <>
            <img
              src={frame.src}
              alt={frame.caption || frame.code}
              className="bw-photo"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            {editMode && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
                className="font-mono-film"
                style={{
                  position: 'absolute',
                  bottom: 10,
                  right: 10,
                  background: 'rgba(5,5,5,0.85)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.35)',
                  padding: '6px 10px',
                  fontSize: 9,
                  letterSpacing: '0.12em',
                  cursor: 'pointer',
                }}
              >
                REPLACE PHOTO
              </button>
            )}
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: 24 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                border: '1px dashed rgba(255,255,255,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 14px',
                color: '#a3a3a3',
              }}
            >
              <ImagePlus size={20} />
            </div>
            <div
              className="font-mono-film"
              style={{
                fontSize: 10,
                letterSpacing: '0.2em',
                color: '#d4d4d4',
                marginBottom: 6,
              }}
            >
              BLANK CANVAS // {frame.code}
            </div>
            <div
              className="font-serif-cinema"
              style={{ fontSize: 15, fontStyle: 'italic', color: '#737373' }}
            >
              Click or drop photo to expose frame
            </div>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload(file);
            e.target.value = '';
          }}
          style={{ display: 'none' }}
        />
      </div>

      {/* Caption & Year Footer */}
      <div
        style={{
          padding: '12px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        {editMode ? (
          <>
            <input
              type="text"
              value={frame.caption}
              onChange={(e) => onUpdate({ caption: e.target.value })}
              placeholder="Write a funny or emotional caption..."
              className="font-serif-cinema"
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
                color: '#f5f5f5',
                fontSize: 16,
                fontStyle: 'italic',
                padding: '4px 0',
                outline: 'none',
              }}
            />
            <input
              type="text"
              value={frame.year}
              onChange={(e) => onUpdate({ year: e.target.value })}
              placeholder="YEAR / ERA (e.g. 2012, GOA TRIP)"
              className="font-mono-film"
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                color: '#737373',
                fontSize: 10,
                letterSpacing: '0.14em',
                padding: '2px 0',
                outline: 'none',
              }}
            />
          </>
        ) : (
          <div style={{ minHeight: 36, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div
              className="font-serif-cinema"
              style={{
                fontSize: 16,
                fontStyle: 'italic',
                color: frame.caption ? '#e5e5e5' : '#4a4a4a',
              }}
            >
              {frame.caption || 'Caption pending...'}
            </div>
            {frame.year && (
              <div
                className="font-mono-film"
                style={{ fontSize: 9, letterSpacing: '0.16em', color: '#737373', marginTop: 3 }}
              >
                {frame.year}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function lightboxNavBtn(side) {
  return {
    position: 'absolute',
    [side]: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(10,10,10,0.8)',
    border: '1px solid rgba(255,255,255,0.25)',
    color: '#fff',
    width: 44,
    height: 44,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  };
}
