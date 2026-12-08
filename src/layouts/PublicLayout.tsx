import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { VisitorAppearanceDrawer } from '@/components/Overlays/VisitorAppearanceDrawer';
import { AdsAiAssistant } from '@/components/Overlays/AdsAiAssistant';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { useEcosystem } from '@/context/EcosystemContext';

export const PublicLayout: React.FC = () => {
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const location = useLocation();
  const { effectiveAnimationsEnabled } = useEcosystem();

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgressBar />
      <Navbar onOpenAppearance={() => setAppearanceOpen(true)} />
      <main className="flex-1 pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={effectiveAnimationsEnabled ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={effectiveAnimationsEnabled ? { opacity: 0, y: -6 } : undefined}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <VisitorAppearanceDrawer
        isOpen={appearanceOpen}
        onToggle={() => setAppearanceOpen((o) => !o)}
        onClose={() => setAppearanceOpen(false)}
      />
      <AdsAiAssistant />
    </div>
  );
};
