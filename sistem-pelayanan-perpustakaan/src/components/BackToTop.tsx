import { AnimatePresence, motion } from 'motion/react';

interface BackToTopProps {
  visible: boolean;
  onClick: () => void;
}

export function BackToTop({ visible, onClick }: BackToTopProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onClick}
          aria-label="Kembali ke atas"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#4AA570] hover:bg-[#3A8A5B] text-white shadow-lg shadow-emerald-950/20 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4AA570]"
        >
          <i className="ri-arrow-up-line text-xl" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
