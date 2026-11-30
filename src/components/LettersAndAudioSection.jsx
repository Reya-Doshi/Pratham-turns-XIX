import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  Mic,
  Square,
  Upload,
  Play,
  Pause,
  Trash2,
  X,
  Feather,
  Volume2,
} from 'lucide-react';
import { fileToDataUrl } from '../utils/storage.js';

export default function LettersAndAudioSection({
  castLetters,
  editMode,
  onUpdateCastMember,
}) {
  const [activeLetterId, setActiveLetterId] = useState(null);
  const [playingId, setPlayingId] = useState(null);

  const featuredMember = castLetters.find((c) => c.featured);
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
              READ &amp; LISTEN.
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

        {/* Featured Premiere Card: Mumma & Papa */}
        {featuredMember && (
          <div style={{ marginBottom: 28 }}>
            <CastCard
              member={featuredMember}
              featured
              editMode={editMode}
              isPlaying={playingId === featuredMember.id}
              onPlayToggle={() =>
                setPlayingId((cur) =>
                  cur === featuredMember.id ? null : featuredMember.id
                )
              }
              onOpenLetter={() => setActiveLetterId(featuredMember.id)}
              onUpdate={(patch) => onUpdateCastMember(featuredMember.id, patch)}
            />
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
              editMode={editMode}
              isPlaying={playingId === member.id}
              onPlayToggle={() =>
                setPlayingId((cur) => (cur === member.id ? null : member.id))
              }
              onOpenLetter={() => setActiveLetterId(member.id)}
              onUpdate={(patch) => onUpdateCastMember(member.id, patch)}
            />
          ))}
        </div>
      </div>

      {/* Letter Reader / Writer Cinema Modal */}
      {activeMember && (
        <LetterModal
          member={activeMember}
          editMode={editMode}
          onClose={() => setActiveLetterId(null)}
          onUpdate={(patch) => onUpdateCastMember(activeMember.id, patch)}
        />
      )}
    </section>
  );
}

function CastCard({
  member,
  index = 0,
  featured = false,
  editMode,
  isPlaying,
  onPlayToggle,
  onOpenLetter,
  onUpdate,
}) {
  const hasLetter = member.letter.trim().length > 0;
  const hasAudio = Boolean(member.audioDataUrl);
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
      <div>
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
          <span>{member.sceneTag}</span>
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

        {/* Letter Preview / Blank Canvas Prompt */}
        <div
          onClick={onOpenLetter}
          className={!hasLetter ? 'empty-canvas-grid' : ''}
          style={{
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '16px 18px',
            cursor: 'pointer',
            minHeight: featured ? 105 : 96,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: hasLetter ? 'rgba(255,255,255,0.02)' : 'transparent',
            transition: 'border-color 0.2s ease',
          }}
        >
          {hasLetter ? (
            <p
              className="font-serif-cinema"
              style={{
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
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#737373' }}>
              <Feather size={16} />
              <span className="font-serif-cinema" style={{ fontSize: 17, fontStyle: 'italic' }}>
                Click to write {member.name}&apos;s letter to Pratham...
              </span>
            </div>
          )}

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
            {hasLetter ? (editMode ? 'READ / EDIT LETTER →' : 'OPEN FULL LETTER →') : 'WRITE LETTER →'}
          </div>
        </div>
      </div>

      {/* Audio Note Player / Recorder Slot */}
      <AudioNoteSlot
        member={member}
        editMode={editMode}
        isPlaying={isPlaying}
        onPlayToggle={onPlayToggle}
        onUpdate={onUpdate}
        hasAudio={hasAudio}
      />
    </div>
  );
}

function AudioNoteSlot({
  member,
  editMode,
  isPlaying,
  onPlayToggle,
  onUpdate,
  hasAudio,
}) {
  const audioRef = useRef(null);
  const fileRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [micError, setMicError] = useState('');

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!recording) return;
    const interval = setInterval(() => setRecordSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [recording]);

  const handleAudioUpload = async (file) => {
    if (!file || !file.type.startsWith('audio/')) return;
    const dataUrl = await fileToDataUrl(file);
    onUpdate({
      audioDataUrl: dataUrl,
      audioTitle: file.name.replace(/\.[^/.]+$/, ''),
    });
  };

  const startRecording = async () => {
    setMicError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const dataUrl = await fileToDataUrl(blob);
        onUpdate({
          audioDataUrl: dataUrl,
          audioTitle: `Voice Note — ${member.name}`,
        });
        stream.getTracks().forEach((t) => t.stop());
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecordSeconds(0);
      setRecording(true);
    } catch {
      setMicError('Mic access denied or unavailable. You can upload an audio file instead.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const fmtTime = (sec) => {
    if (!sec || Number.isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div
      style={{
        border: '1px solid rgba(255,255,255,0.12)',
        background: '#050505',
        padding: '14px 16px',
      }}
    >
      <div
        className="font-mono-film"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 9,
          letterSpacing: '0.16em',
          color: '#737373',
          marginBottom: 10,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Volume2 size={12} />
          {hasAudio ? member.audioTitle.toUpperCase() : 'VOICE NOTE SLOT (BLANK)'}
        </span>

        {hasAudio && editMode && (
          <button
            onClick={() => onUpdate({ audioDataUrl: null })}
            title="Remove Audio Note"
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
          >
            <Trash2 size={11} /> CLEAR
          </button>
        )}
      </div>

      {hasAudio ? (
        <div>
          <audio
            ref={audioRef}
            src={member.audioDataUrl}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => {
              const cur = e.currentTarget.currentTime;
              const dur = e.currentTarget.duration || 1;
              setCurrentTime(cur);
              setProgress((cur / dur) * 100);
            }}
            onEnded={() => {
              if (isPlaying) onPlayToggle();
              setProgress(0);
              setCurrentTime(0);
            }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={onPlayToggle}
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: '#EBD5B3',
                color: '#050505',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {isPlaying ? <Pause size={15} fill="#050505" /> : <Play size={15} fill="#050505" />}
            </button>

            {/* Cassette Waveform Bar */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2.5,
                  height: 22,
                  marginBottom: 4,
                }}
              >
                {[
                  0.35, 0.7, 0.5, 0.95, 0.65, 0.4, 0.85, 1, 0.55, 0.75, 0.45, 0.9,
                  0.6, 0.4, 0.8, 0.95, 0.5, 0.7, 0.35, 0.85, 0.6, 0.45, 0.75, 0.4,
                ].map((h, idx, arr) => {
                  const pct = (idx / arr.length) * 100;
                  const played = pct <= progress;
                  return (
                    <div
                      key={idx}
                      className={isPlaying ? 'eq-bar' : ''}
                      style={{
                        flex: 1,
                        height: `${h * 100}%`,
                        borderRadius: 2,
                        background: played || isPlaying ? '#EBD5B3' : 'rgba(255,255,255,0.2)',
                        animationDelay: `${idx * 0.05}s`,
                      }}
                    />
                  );
                })}
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => {
                  const pct = Number(e.target.value);
                  if (audioRef.current && duration) {
                    audioRef.current.currentTime = (pct / 100) * duration;
                  }
                  setProgress(pct);
                }}
                style={{ width: '100%', accentColor: '#ffffff', cursor: 'pointer', height: 3 }}
              />
            </div>

            <span
              className="font-mono-film"
              style={{ fontSize: 10, color: '#a3a3a3', minWidth: 68, textAlign: 'right' }}
            >
              {fmtTime(currentTime)} / {fmtTime(duration)}
            </span>
          </div>
        </div>
      ) : (
        <div>
          {recording ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div
                className="font-mono-film"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 11,
                  color: '#ffffff',
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: '#ffffff',
                    display: 'inline-block',
                  }}
                />
                RECORDING... {fmtTime(recordSeconds)}
              </div>
              <button
                onClick={stopRecording}
                className="font-mono-film"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#ffffff',
                  color: '#050505',
                  border: 'none',
                  padding: '7px 14px',
                  fontSize: 10,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Square size={11} fill="#050505" /> STOP &amp; SAVE
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                onClick={() => fileRef.current?.click()}
                className="font-mono-film"
                style={audioActionBtn}
              >
                <Upload size={12} /> UPLOAD AUDIO
              </button>
              <button onClick={startRecording} className="font-mono-film" style={audioActionBtn}>
                <Mic size={12} /> RECORD VOICE NOTE
              </button>
            </div>
          )}

          {micError && (
            <div className="font-mono-film" style={{ fontSize: 9, color: '#a3a3a3', marginTop: 8 }}>
              {micError}
            </div>
          )}

          <input
            ref={fileRef}
            type="file"
            accept="audio/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleAudioUpload(file);
              e.target.value = '';
            }}
            style={{ display: 'none' }}
          />
        </div>
      )}
    </div>
  );
}

const audioActionBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '8px 12px',
  background: 'transparent',
  border: '1px solid rgba(255,255,255,0.22)',
  color: '#e5e5e5',
  fontSize: 10,
  letterSpacing: '0.12em',
  cursor: 'pointer',
};

function LetterModal({ member, editMode, onClose, onUpdate }) {
  const [isEditing, setIsEditing] = useState(editMode || member.letter.trim() === '');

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

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              onClick={() => setIsEditing((v) => !v)}
              className="font-mono-film"
              style={{
                padding: '7px 14px',
                background: isEditing ? '#ffffff' : 'transparent',
                color: isEditing ? '#050505' : '#e5e5e5',
                border: '1px solid rgba(255,255,255,0.3)',
                fontSize: 10,
                letterSpacing: '0.14em',
                cursor: 'pointer',
              }}
            >
              {isEditing ? 'PREVIEW LETTER' : 'EDIT LETTER'}
            </button>
            <button
              onClick={onClose}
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
        </div>

        {/* Body */}
        {isEditing ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <textarea
              value={member.letter}
              onChange={(e) => onUpdate({ letter: e.target.value })}
              placeholder={`Dear Pratham,\n\nWrite ${member.name}'s funny, chaotic, or emotional 19th birthday letter here...`}
              rows={10}
              className="font-serif-cinema"
              style={{
                width: '100%',
                background: '#050505',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#f5f5f5',
                fontSize: 21,
                lineHeight: 1.6,
                padding: 20,
                outline: 'none',
                resize: 'vertical',
              }}
            />
            <div>
              <label
                className="font-mono-film"
                style={{
                  display: 'block',
                  fontSize: 10,
                  letterSpacing: '0.16em',
                  color: '#7a7a7a',
                  marginBottom: 6,
                }}
              >
                SIGN-OFF
              </label>
              <input
                type="text"
                value={member.signOff}
                onChange={(e) => onUpdate({ signOff: e.target.value })}
                className="font-serif-cinema"
                style={{
                  width: '100%',
                  background: '#050505',
                  border: '1px solid rgba(255,255,255,0.18)',
                  color: '#f5f5f5',
                  fontSize: 20,
                  fontStyle: 'italic',
                  padding: '10px 14px',
                  outline: 'none',
                }}
              />
            </div>
          </div>
        ) : (
          <div>
            <p
              className="font-serif-cinema"
              style={{
                fontSize: 23,
                lineHeight: 1.65,
                color: '#f2f2f2',
                whiteSpace: 'pre-wrap',
                minHeight: 180,
              }}
            >
              {member.letter || 'This letter canvas is still blank. Click "EDIT LETTER" to write!'}
            </p>
            <div
              className="font-serif-cinema"
              style={{
                marginTop: 32,
                fontSize: 22,
                fontStyle: 'italic',
                color: '#b3b3b3',
                textAlign: 'right',
              }}
            >
              — {member.signOff}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
