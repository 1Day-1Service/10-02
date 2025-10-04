import { Color } from '@/types/palette';
import { rgbToHex } from './color-converter';

interface ColorBucket {
  r: number;
  g: number;
  b: number;
  count: number;
}

export async function extractColorsFromImage(imageUrl: string): Promise<Color[]> {
  try {
    // Create image element
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = imageUrl;
    });

    // Create canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context not available');

    // Resize for performance
    const maxSize = 200;
    const scale = Math.min(maxSize / img.width, maxSize / img.height);
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;

    // Draw image
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Get image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;

    // Color quantization using simple bucketing
    const bucketSize = 32; // Reduce color space
    const colorMap = new Map<string, ColorBucket>();

    for (let i = 0; i < pixels.length; i += 4) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      const a = pixels[i + 3];

      // Skip transparent pixels
      if (a < 125) continue;

      // Skip very dark and very light colors
      const brightness = (r + g + b) / 3;
      if (brightness < 20 || brightness > 235) continue;

      // Bucket colors
      const br = Math.floor(r / bucketSize) * bucketSize;
      const bg = Math.floor(g / bucketSize) * bucketSize;
      const bb = Math.floor(b / bucketSize) * bucketSize;
      const key = `${br}-${bg}-${bb}`;

      const existing = colorMap.get(key);
      if (existing) {
        existing.r += r;
        existing.g += g;
        existing.b += b;
        existing.count++;
      } else {
        colorMap.set(key, { r, g, b, count: 1 });
      }
    }

    // Sort by popularity and get top colors
    const sortedColors = Array.from(colorMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 8); // Get top 8 colors

    // Calculate total
    const totalPixels = sortedColors.reduce((sum, c) => sum + c.count, 0);

    // Convert to Color objects
    const colors: Color[] = sortedColors.map((bucket, index) => {
      const r = Math.round(bucket.r / bucket.count);
      const g = Math.round(bucket.g / bucket.count);
      const b = Math.round(bucket.b / bucket.count);
      const percentage = (bucket.count / totalPixels) * 100;

      return {
        id: `color-${index}`,
        hex: rgbToHex(r, g, b),
        rgb: { r, g, b },
        population: bucket.count,
        percentage: Math.round(percentage * 10) / 10,
      };
    });

    return colors;
  } catch (error) {
    console.error('Error extracting colors:', error);
    throw new Error('색상 추출에 실패했습니다.');
  }
}

export function generatePaletteId(): string {
  return `palette-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

