import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Camera, Loader2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/** Côté de la zone de cadrage à l'écran (px) et de l'image envoyée (px). */
const VIEW = 256;
const OUTPUT = 320;
/** Au-delà, le navigateur peine à décoder ; on refuse avant même de recadrer. */
const MAX_SOURCE_BYTES = 15 * 1024 * 1024;
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp'];

interface Frame {
  zoom: number;
  left: number;
  top: number;
}

function baseScale(img: HTMLImageElement) {
  return Math.max(VIEW / img.naturalWidth, VIEW / img.naturalHeight);
}

function clampFrame(img: HTMLImageElement, f: Frame): Frame {
  const w = img.naturalWidth * baseScale(img) * f.zoom;
  const h = img.naturalHeight * baseScale(img) * f.zoom;
  return {
    zoom: f.zoom,
    left: Math.min(0, Math.max(VIEW - w, f.left)),
    top: Math.min(0, Math.max(VIEW - h, f.top)),
  };
}

/**
 * Choix et cadrage de la photo de profil : on glisse pour placer, on zoome avec
 * le curseur, puis l'image est recadrée en carré et réduite (320 px, JPEG) dans
 * le navigateur avant l'envoi.
 */
export default function AvatarPicker({
  open,
  hasPhoto,
  onClose,
  onSave,
  onRemove,
}: {
  open: boolean;
  hasPhoto: boolean;
  onClose: () => void;
  onSave: (image: Blob) => Promise<void>;
  onRemove: () => Promise<void>;
}) {
  const { t } = useTranslation('components', { keyPrefix: 'avatar' });
  const inputRef = useRef<HTMLInputElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [frame, setFrame] = useState<Frame>({ zoom: 1, left: 0, top: 0 });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<'save' | 'remove' | null>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const urlRef = useRef<string | null>(null);

  const reset = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setImg(null);
    setError(null);
    setFrame({ zoom: 1, left: 0, top: 0 });
  }, []);

  useEffect(() => {
    if (!open) reset();
  }, [open, reset]);

  const pickFile = (file: File | undefined) => {
    setError(null);
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setError(t('badType'));
      return;
    }
    if (file.size > MAX_SOURCE_BYTES) {
      setError(t('tooBig'));
      return;
    }
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      urlRef.current = url;
      const w = image.naturalWidth * baseScale(image);
      const h = image.naturalHeight * baseScale(image);
      setImg(image);
      setFrame({ zoom: 1, left: (VIEW - w) / 2, top: (VIEW - h) / 2 });
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      setError(t('unreadable'));
    };
    image.src = url;
  };

  const setZoom = (zoom: number) => {
    if (!img) return;
    setFrame((f) => {
      const ratio = zoom / f.zoom;
      const c = VIEW / 2;
      return clampFrame(img, { zoom, left: c - (c - f.left) * ratio, top: c - (c - f.top) * ratio });
    });
  };

  const nudge = (dx: number, dy: number) => {
    if (img) setFrame((f) => clampFrame(img, { ...f, left: f.left + dx, top: f.top + dy }));
  };

  const save = async () => {
    if (!img) return;
    setBusy('save');
    try {
      const canvas = document.createElement('canvas');
      canvas.width = OUTPUT;
      canvas.height = OUTPUT;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error(t('cropUnsupported'));
      const k = OUTPUT / VIEW;
      const w = img.naturalWidth * baseScale(img) * frame.zoom;
      const h = img.naturalHeight * baseScale(img) * frame.zoom;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, OUTPUT, OUTPUT);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, frame.left * k, frame.top * k, w * k, h * k);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.86));
      if (!blob) throw new Error(t('cropUnsupported'));
      await onSave(blob);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('saveError'));
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    setBusy('remove');
    try {
      await onRemove();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('removeError'));
    } finally {
      setBusy(null);
    }
  };

  const dispW = img ? img.naturalWidth * baseScale(img) * frame.zoom : 0;
  const dispH = img ? img.naturalHeight * baseScale(img) * frame.zoom : 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-camp-ink/40" onClick={busy ? undefined : onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="avatar-picker-title"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="card-sign relative z-10 w-full max-w-sm p-6"
          >
            <button
              type="button"
              onClick={onClose}
              disabled={!!busy}
              aria-label={t('close')}
              className="absolute right-4 top-4 text-camp-bark/50 transition hover:text-camp-ink"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 id="avatar-picker-title" className="mb-1 font-display text-xl font-semibold text-camp-ink">
              {t('title')}
            </h2>
            <p className="mb-4 text-sm text-camp-bark">
              {t('intro')}
            </p>

            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED.join(',')}
              className="sr-only"
              data-testid="avatar-file"
              onChange={(e) => {
                pickFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />

            {img ? (
              <div className="flex flex-col items-center gap-4">
                <div
                  className="relative cursor-grab touch-none select-none overflow-hidden rounded-full bg-camp-sand outline-none ring-camp-sun/50 focus-visible:ring-4 active:cursor-grabbing"
                  style={{ width: VIEW, height: VIEW }}
                  tabIndex={0}
                  role="img"
                  aria-label={t('previewLabel')}
                  onPointerDown={(e) => {
                    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                    drag.current = { x: e.clientX, y: e.clientY, left: frame.left, top: frame.top };
                  }}
                  onPointerMove={(e) => {
                    const d = drag.current;
                    if (!d) return;
                    setFrame(clampFrame(img, { zoom: frame.zoom, left: d.left + e.clientX - d.x, top: d.top + e.clientY - d.y }));
                  }}
                  onPointerUp={() => (drag.current = null)}
                  onPointerCancel={() => (drag.current = null)}
                  onKeyDown={(e) => {
                    const step = e.shiftKey ? 24 : 6;
                    const moves: Record<string, [number, number]> = {
                      ArrowLeft: [step, 0],
                      ArrowRight: [-step, 0],
                      ArrowUp: [0, step],
                      ArrowDown: [0, -step],
                    };
                    const m = moves[e.key];
                    if (m) {
                      e.preventDefault();
                      nudge(m[0], m[1]);
                    }
                  }}
                >
                  <img
                    src={img.src}
                    alt=""
                    draggable={false}
                    className="pointer-events-none absolute max-w-none"
                    style={{ left: frame.left, top: frame.top, width: dispW, height: dispH }}
                  />
                </div>
                <div className="flex w-full items-center gap-3">
                  <button type="button" className="icon-btn !h-8 !w-8" aria-label={t('zoomOut')} onClick={() => setZoom(Math.max(1, frame.zoom - 0.25))}>
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={0.01}
                    value={frame.zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    aria-label={t('zoom')}
                    className="flex-1 accent-camp-ember"
                  />
                  <button type="button" className="icon-btn !h-8 !w-8" aria-label={t('zoomIn')} onClick={() => setZoom(Math.min(3, frame.zoom + 0.25))}>
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs text-camp-bark">{t('dragHint')}</p>
                <div className="flex w-full flex-col-reverse gap-2 sm:flex-row">
                  <button type="button" className="btn-ghost flex-1" onClick={() => inputRef.current?.click()} disabled={!!busy}>
                    {t('other')}
                  </button>
                  <button type="button" className="btn-primary flex-1" onClick={() => void save()} disabled={!!busy}>
                    {busy === 'save' ? <Loader2 className="h-5 w-5 animate-spin" /> : t('save')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-camp-ink/20 bg-camp-paper px-4 py-8 text-camp-bark transition hover:border-camp-ember hover:text-camp-ink"
                  onClick={() => inputRef.current?.click()}
                >
                  <Camera className="h-8 w-8" />
                  <span className="font-semibold">{t('choose')}</span>
                  <span className="text-xs">{t('formats')}</span>
                </button>
                {hasPhoto && (
                  <button type="button" className="btn-ghost text-camp-berry" onClick={() => void remove()} disabled={!!busy}>
                    {busy === 'remove' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    {t('remove')}
                  </button>
                )}
              </div>
            )}

            {error && (
              <p role="alert" className="mt-3 text-sm font-semibold text-camp-berry">
                {error}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
