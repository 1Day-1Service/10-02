'use client';

import { Color } from '@/types/palette';
import { ColorCard } from './color-card';

interface PaletteGridProps {
  colors: Color[];
}

export function PaletteGrid({ colors }: PaletteGridProps) {
  if (colors.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <p>이미지를 업로드하면 색상 팔레트가 표시됩니다</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {colors.map((color) => (
        <ColorCard key={color.id} color={color} />
      ))}
    </div>
  );
}

