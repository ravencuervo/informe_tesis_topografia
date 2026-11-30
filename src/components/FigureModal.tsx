import { useEffect } from 'react';
import type { ThesisFigure } from '../data/thesisData';

interface FigureModalProps {
  figure: ThesisFigure | null;
  onClose: () => void;
}

export function FigureModal({ figure, onClose }: FigureModalProps) {
  useEffect(() => {
    if (!figure) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [figure, onClose]);

  if (!figure) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#001538]/80 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={figure.title}
    >
      <div
        className="animate-modal-pop relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 bg-gradient-to-r from-[#00205B] to-[#004AAD] px-6 py-4 text-white">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#7DD3FC] uppercase tabular-nums">
              {figure.number}
            </p>
            <h3 className="mt-1 text-base font-semibold text-white">{figure.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors duration-200 hover:bg-white/25"
            aria-label="Cerrar vista ampliada"
          >
            <i className="bi bi-x-lg text-sm" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-[#F6F8FC] p-4 sm:p-6">
          <img
            src={figure.src}
            alt={figure.title}
            className="mx-auto max-h-[68vh] w-auto rounded-xl bg-white object-contain shadow-sm"
          />
        </div>

        <div className="border-t border-slate-200 bg-white px-6 py-3.5 text-xs text-slate-600">
          <i className="bi bi-info-circle-fill mr-2 text-[#004AAD]" />
          {figure.note}
        </div>
      </div>
    </div>
  );
}
