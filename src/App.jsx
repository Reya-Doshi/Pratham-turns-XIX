import React, { useEffect, useState } from 'react';
import FilmLeaderIntro from './components/FilmLeaderIntro.jsx';
import ChampagneDotGrid from './components/ChampagneDotGrid.jsx';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import CategoryGallerySection from './components/CategoryGallerySection.jsx';
import VideoVaultSection from './components/VideoVaultSection.jsx';
import LettersAndAudioSection from './components/LettersAndAudioSection.jsx';
import EndCreditsSection from './components/EndCreditsSection.jsx';
import PhotoZoomModal from './components/PhotoZoomModal.jsx';
import mosaicData from './data/mosaicData.json';
import { assetUrl } from './utils/assetUrl.js';
import { INITIAL_CAST_LETTERS } from './data/initialCanvas.js';
import { loadCanvasState, saveCanvasState } from './utils/storage.js';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [zoomPhotoIndex, setZoomPhotoIndex] = useState(null);
  const [castLetters, setCastLetters] = useState(INITIAL_CAST_LETTERS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    loadCanvasState().then((saved) => {
      if (saved?.castLetters) {
        const merged = INITIAL_CAST_LETTERS.map((initItem) => {
          const found = saved.castLetters.find((s) => s.id === initItem.id);
          if (!found) return initItem;
          return {
            ...initItem,
            ...found,
            letter: found.letter?.trim() ? found.letter : initItem.letter,
          };
        });
        setCastLetters(merged);
      }
      setHydrated(true);
    });
  }, []);

  // Preload mosaic thumbnails & overlays in the background during the 5-4-3-2-1 countdown
  useEffect(() => {
    const preload = (src) => {
      if (!src) return;
      const img = new Image();
      img.src = assetUrl(src);
    };
    preload(mosaicData.grownOverlay);
    preload(mosaicData.childOverlay);
    mosaicData.items.forEach((it) => preload(it.thumb));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveCanvasState({ castLetters });
  }, [castLetters, hydrated]);

  const handleUpdateCastMember = (memberId, patch) => {
    setCastLetters((prev) =>
      prev.map((member) =>
        member.id === memberId ? { ...member, ...patch } : member
      )
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#050505', color: '#f5f5f5', position: 'relative' }}>
      {/* Interactive Champagne Dot-Grid Background */}
      <ChampagneDotGrid />

      {showIntro && <FilmLeaderIntro onEnter={() => setShowIntro(false)} />}

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />

        <main>
          <HeroSection />
          <CategoryGallerySection onSelectPhoto={setZoomPhotoIndex} />
          <VideoVaultSection />
          <LettersAndAudioSection
            castLetters={castLetters}
            editMode={true}
            onUpdateCastMember={handleUpdateCastMember}
          />
          <EndCreditsSection onReplayIntro={() => setShowIntro(true)} />
        </main>
      </div>

      <PhotoZoomModal
        items={mosaicData.items}
        activeIndex={zoomPhotoIndex}
        onClose={() => setZoomPhotoIndex(null)}
        onSelectIndex={setZoomPhotoIndex}
      />
    </div>
  );
}
