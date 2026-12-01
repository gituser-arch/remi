import React, { useEffect, useState } from 'react';

interface CutoutImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  /** Minimum RGB brightness (0-255) considered background during edge flood-fill */
  threshold?: number;
}

const cutoutCache = new Map<string, string>();

/**
 * Strips solid light studio background via fast edge-only BFS flood-fill
 * so inner whites (petals, frosting, porcelain, highlights) stay untouched.
 */
export const CutoutImage: React.FC<CutoutImageProps> = ({
  src,
  alt,
  className = '',
  style,
  threshold = 232,
}) => {
  const cacheKey = `${src}::${threshold}`;
  const [processedSrc, setProcessedSrc] = useState<string>(
    () => cutoutCache.get(cacheKey) ?? src
  );

  useEffect(() => {
    const cached = cutoutCache.get(cacheKey);
    if (cached) {
      setProcessedSrc(cached);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      if (cancelled) return;

      // Downscale slightly if massive for instant mobile cutout processing
      const maxDim = 960;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;

      const total = w * h;
      const visited = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const isBg = (idx: number): boolean => {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        // Bright & near-neutral grey/white
        return minC >= threshold - 18 && maxC - minC <= 22 && (r + g + b) / 3 >= threshold;
      };

      const enqueue = (idx: number) => {
        if (visited[idx]) return;
        if (!isBg(idx)) return;
        visited[idx] = 1;
        queue[tail++] = idx;
      };

      // Seed all four edges
      for (let x = 0; x < w; x++) {
        enqueue(x);
        enqueue((h - 1) * w + x);
      }
      for (let y = 0; y < h; y++) {
        enqueue(y * w);
        enqueue(y * w + (w - 1));
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % w;
        const y = (idx - x) / w;

        // Clear background pixel
        data[idx * 4 + 3] = 0;

        if (x > 0) enqueue(idx - 1);
        if (x < w - 1) enqueue(idx + 1);
        if (y > 0) enqueue(idx - w);
        if (y < h - 1) enqueue(idx + w);
      }

      // Soft 1px edge feathering for pixels directly bordering cleared background
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          if (visited[idx]) continue;
          const touchesBg =
            visited[idx - 1] ||
            visited[idx + 1] ||
            visited[idx - w] ||
            visited[idx + w];
          if (touchesBg) {
            const p = idx * 4;
            const avg = (data[p] + data[p + 1] + data[p + 2]) / 3;
            if (avg > threshold - 38) {
              const alphaRatio = Math.max(
                0,
                Math.min(1, (threshold + 4 - avg) / 42)
              );
              data[p + 3] = Math.round(data[p + 3] * alphaRatio);
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      const outUrl = canvas.toDataURL('image/png');
      cutoutCache.set(cacheKey, outUrl);
      if (!cancelled) {
        setProcessedSrc(outUrl);
      }
    };

    return () => {
      cancelled = true;
    };
  }, [cacheKey, src, threshold]);

  return (
    <img
      src={processedSrc}
      alt={alt}
      className={className}
      style={style}
      draggable={false}
    />
  );
};
