'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Color } from '@/types/palette';
import { getContrastColor, formatRgb } from '@/lib/color-converter';
import { cn } from '@/lib/utils';

interface ColorCardProps {
  color: Color;
}

export function ColorCard({ color }: ColorCardProps) {
  const [copied, setCopied] = useState(false);
  const textColor = getContrastColor(color.hex);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(color.hex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <div
      className="rounded-lg overflow-hidden shadow-md transition-transform hover:scale-105 cursor-pointer"
      onClick={handleCopy}
    >
      <div
        className="h-32 flex items-center justify-center relative group"
        style={{ backgroundColor: color.hex }}
      >
        <div
          className={cn(
            'absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors',
            'flex items-center justify-center'
          )}
        >
          {copied ? (
            <Check className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: textColor }} />
          ) : (
            <Copy className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: textColor }} />
          )}
        </div>
      </div>
      <div className="bg-white p-3 space-y-1">
        <div className="font-mono text-sm font-bold">{color.hex}</div>
        <div className="text-xs text-muted-foreground">
          {formatRgb(color.rgb.r, color.rgb.g, color.rgb.b)}
        </div>
        {color.percentage !== undefined && (
          <div className="text-xs text-muted-foreground">
            {color.percentage}%
          </div>
        )}
      </div>
    </div>
  );
}

