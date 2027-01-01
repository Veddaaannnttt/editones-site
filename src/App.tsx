import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { ServicesSection } from './components/ServicesSection';
import { StrengthsStrip } from './components/StrengthsStrip';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { Footer } from './components/Footer';
import {
  ProjectFormatOption,
  StartProjectModal,
} from './components/StartProjectModal';
import { PreviewMedia, PreviewModal } from './components/PreviewModal';
import { NoiseTexture } from './components/magicui/noise-texture';
import { formatTag, type VideoFormat } from './data/portfolio';

export function App() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectModalFormat, setProjectModalFormat] =
    useState<ProjectFormatOption>('Short-Form (9:16)');
  const [previewMedia, setPreviewMedia] = useState<PreviewMedia | null>(null);

  const openProjectModal = (format: ProjectFormatOption = 'Short-Form (9:16)') => {
    setProjectModalFormat(format);
    setProjectModalOpen(true);
  };

  const handleRequestSimilar = (format: VideoFormat) => {
    setPreviewMedia(null);
    openProjectModal(
      format === 'short-form' ? 'Short-Form (9:16)' : 'Long-Form (16:9)'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-ink-black text-white">
      <Navbar />

      <main id="top" className="flex-1">
        <Hero
          onStartProject={() => openProjectModal()}
          onSelectFrame={(frame) =>
            setPreviewMedia({
              title: frame.title,
              subtitle: frame.aspectLabel,
              aspectLabel: frame.aspectLabel,
              format: frame.format,
              duration: frame.duration,
              image: frame.image,
              alt: frame.alt,
              notes: frame.notes,
              outcome: frame.outcome,
              videoUrl: frame.videoUrl,
            })
          }
        />

        <SelectedWork
          onSelectWork={(item) =>
            setPreviewMedia({
              title: item.title,
              subtitle: formatTag(item),
              aspectLabel: item.aspectLabel,
              format: item.format,
              duration: item.duration,
              image: item.image,
              alt: item.alt,
              notes: item.notes,
              outcome: item.outcome,
              videoUrl: item.videoUrl,
            })
          }
        />

        <ServicesSection />

        <StrengthsStrip />

        <ProcessSection />

        <PricingSection onStartProject={() => openProjectModal()} />
      </main>

      <Footer onStartProject={() => openProjectModal()} />

      <StartProjectModal
        isOpen={projectModalOpen}
        initialFormat={projectModalFormat}
        onClose={() => setProjectModalOpen(false)}
      />

      <PreviewModal
        media={previewMedia}
        onClose={() => setPreviewMedia(null)}
        onRequestSimilar={handleRequestSimilar}
      />

      {/* Subtle dark-cinema film grain over the full viewport (Magic UI NoiseTexture, opacity 0.03) */}
      <div className="film-grain" aria-hidden="true">
        <NoiseTexture
          frequency={0.82}
          octaves={3}
          slope={1}
          noiseOpacity={1}
          className="opacity-100 dark:opacity-100"
        />
      </div>
    </div>
  );
}

export default App;
