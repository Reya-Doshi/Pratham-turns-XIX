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

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [zoomPhotoIndex, setZoomPhotoIndex] = useState(null);

  // Preload all overlays, letter photo, mosaic/video thumbs, and full-res photos on mount
  useEffect(() => {
    let cancelled = false;

    const preloadImg = (src) =>
      new Promise((resolve) => {
        if (!src) return resolve();
        const img = new Image();
        img.decoding = 'async';
        img.onload = resolve;
        img.onerror = resolve;
        img.src = assetUrl(src);
        if (img.complete) resolve();
      });

    const priorityUrls = [
      mosaicData.grownOverlay,
      mosaicData.childOverlay,
      '/mom-letter.jpg',
      ...mosaicData.items.map((it) => it.thumb),
      ...(mosaicData.videos || []).map((v) => v.thumb),
    ].filter(Boolean);

    const fullUrls = mosaicData.items.map((it) => it.full).filter(Boolean);

    Promise.all(priorityUrls.map(preloadImg)).then(() => {
      if (cancelled) return;
      let cursor = 0;
      const concurrency = 6;
      const worker = async () => {
        while (!cancelled && cursor < fullUrls.length) {
          const next = fullUrls[cursor++];
          await preloadImg(next);
        }
      };
      for (let i = 0; i < concurrency; i++) {
        worker();
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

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
          <LettersAndAudioSection castLetters={INITIAL_CAST_LETTERS} />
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
