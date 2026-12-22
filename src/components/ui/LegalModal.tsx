import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { LEGAL_CONTENT } from '../../data/edaptData';

interface LegalModalProps {
  activeKey: string | null;
  onClose: () => void;
}

export function LegalModal({ activeKey, onClose }: LegalModalProps) {
  const doc = activeKey ? LEGAL_CONTENT[activeKey] : null;

  useEffect(() => {
    if (!activeKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeKey, onClose]);

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/60 backdrop-blur-sm p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E4E9EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E9EF] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#009976]">
                  {doc.updated}
                </p>
                <h3 id="legal-modal-title" className="text-2xl font-bold text-[#0A2540] mt-1">
                  {doc.title}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-[#4A5B6E] hover:bg-[#F6F8FA] hover:text-[#0A2540] transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#4A5B6E] leading-relaxed">
              {doc.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="mt-7 flex justify-end">
              <button
                onClick={onClose}
                className="rounded-full bg-[#0A2540] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#113252] transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
