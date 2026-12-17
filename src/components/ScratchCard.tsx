import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Carte à gratter : le contenu est caché sous une couche qu'on efface du doigt
 * ou de la souris. Une fois grattée, elle reste ouverte (mémorisée par `storageKey`).
 */
export default function ScratchCard({ storageKey, children }: { storageKey: string; children: ReactNode }) {
  const { t } = useTranslation('lobby', { keyPrefix: 'scratch' });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  const [done, setDone] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === '1';
    } catch {
      return false;
    }
  });

  const finish = () => {
    setDone(true);
    try {
      localStorage.setItem(storageKey, '1');
    } catch {
      /* rien à garder */
    }
  };

  useEffect(() => {
    if (done) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ratio = window.devicePixelRatio || 1;
    const { width, height } = wrap.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    // Couche argentée avec des petites rayures, et une invitation à gratter.
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#b9bcc2');
    grad.addColorStop(0.5, '#e6e7ea');
    grad.addColorStop(1, '#a7abb2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    for (let x = -height; x < width; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x, height);
      ctx.lineTo(x + height, 0);
      ctx.stroke();
    }
    ctx.fillStyle = '#17191d';
    ctx.font = '600 16px Archivo, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('hint'), width / 2, height / 2);
  }, [done, t]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(clientX - rect.left, clientY - rect.top, 22, 0, Math.PI * 2);
    ctx.fill();
  };

  /** Ouvre la carte quand environ la moitié est grattée. */
  const checkCleared = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    const step = 16;
    for (let i = 3; i < data.length; i += 4 * step) if (data[i] === 0) clear++;
    if (clear / (data.length / (4 * step)) > 0.5) finish();
  };

  return (
    <div ref={wrapRef} className="relative overflow-hidden rounded-md" data-testid="scratch-card">
      {children}
      {!done && (
        <>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none"
            aria-hidden="true"
            onPointerDown={(e) => {
              drawing.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => drawing.current && scratchAt(e.clientX, e.clientY)}
            onPointerUp={() => {
              drawing.current = false;
              checkCleared();
            }}
          />
          {/* Clavier, lecteur d'écran, ou envie d'aller vite */}
          <button type="button" onClick={finish} className="absolute bottom-2 right-2 rounded bg-white/90 px-2 py-1 text-xs font-semibold text-camp-ink shadow">
            {t('reveal')}
          </button>
        </>
      )}
    </div>
  );
}
