import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2, Share2 } from 'lucide-react';
import { toast } from 'react-toastify';

interface Props {
  /** La personne gâtée (celle qui découvre qui était son ami secret). */
  targetName: string;
  /** Photo du cadeau offert, si on en a mis une. */
  photoUrl?: string | null;
  gameName: string;
}

const W = 1080;
const H = 1920;
const RED = '#d4202c';
const INK = '#17191d';
const PAPER = '#f6f4ef';

/** Charge une image distante pour le canevas (null si le serveur refuse le partage). */
function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** Coupe un texte en lignes qui tiennent dans `maxWidth`. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

async function drawStory(opts: { title: string; forLine: string; footer: string; photoUrl?: string | null }): Promise<Blob | null> {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  try {
    await document.fonts?.ready;
  } catch {
    /* polices du système */
  }

  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, W, H);

  // Titre écrit à la main
  ctx.fillStyle = PAPER;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '150px "Reenie Beanie", "Comic Sans MS", cursive';
  const titleLines = wrap(ctx, opts.title, W - 140);
  let y = 300;
  for (const l of titleLines) {
    ctx.fillText(l, W / 2, y);
    y += 140;
  }

  // Photo du cadeau, en polaroïd légèrement penché
  const img = opts.photoUrl ? await loadImage(opts.photoUrl) : null;
  const boxW = 760;
  const boxH = 820;
  const top = Math.max(y + 20, 620);
  ctx.save();
  ctx.translate(W / 2, top + boxH / 2);
  ctx.rotate((-3 * Math.PI) / 180);
  ctx.fillStyle = PAPER;
  ctx.shadowColor = 'rgba(0,0,0,0.25)';
  ctx.shadowBlur = 40;
  ctx.fillRect(-boxW / 2, -boxH / 2, boxW, boxH);
  ctx.shadowBlur = 0;
  const pad = 40;
  const iw = boxW - pad * 2;
  const ih = boxH - pad * 2 - 120;
  if (img) {
    // Recadrage « cover »
    const scale = Math.max(iw / img.width, ih / img.height);
    const sw = iw / scale;
    const sh = ih / scale;
    ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, -boxW / 2 + pad, -boxH / 2 + pad, iw, ih);
  } else {
    ctx.fillStyle = '#e6e8e4';
    ctx.fillRect(-boxW / 2 + pad, -boxH / 2 + pad, iw, ih);
    ctx.fillStyle = RED;
    ctx.font = '260px "Reenie Beanie", cursive';
    ctx.textAlign = 'center';
    ctx.fillText('?', 0, -boxH / 2 + pad + ih / 2 + 90);
  }
  ctx.fillStyle = INK;
  ctx.font = '600 52px Archivo, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(opts.forLine, 0, boxH / 2 - 60, boxW - 80);
  ctx.restore();

  // Signature
  ctx.fillStyle = PAPER;
  ctx.textAlign = 'center';
  ctx.font = '800 72px Archivo, system-ui, sans-serif';
  ctx.fillText('Kidonne', W / 2, H - 200);
  ctx.font = '500 38px Archivo, system-ui, sans-serif';
  ctx.fillText(opts.footer, W / 2, H - 140);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png'));
}

/**
 * « C'était moi ton ami secret ! » : une image au format story (1080 × 1920)
 * avec la photo du cadeau, à partager ou à télécharger après la révélation.
 */
export default function ShareReveal({ targetName, photoUrl, gameName }: Props) {
  const { t } = useTranslation('lobby', { keyPrefix: 'shareReveal' });
  const [busy, setBusy] = useState(false);

  const share = async () => {
    setBusy(true);
    try {
      const blob = await drawStory({
        title: t('title'),
        forLine: t('forLine', { name: targetName }),
        footer: t('footer', { game: gameName }),
        photoUrl,
      });
      if (!blob) throw new Error(t('error'));
      const file = new File([blob], 'kidonne-revelation.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: t('title') });
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') return;
        }
      }
      // Ordinateur ou navigateur sans partage : on télécharge l'image.
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast.success(t('downloaded'));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t('error'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <button type="button" onClick={share} disabled={busy} className="btn-ember" data-testid="share-reveal">
      {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Share2 className="h-5 w-5" />}
      {t('button')}
    </button>
  );
}
