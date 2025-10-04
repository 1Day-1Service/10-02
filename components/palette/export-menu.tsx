'use client';

import { useState } from 'react';
import { Download, FileJson, FileCode, Image as ImageIcon, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Color } from '@/types/palette';
import { exportAsJson, exportAsCss, downloadFile } from '@/lib/palette-exporter';

interface ExportMenuProps {
  colors: Color[];
  disabled?: boolean;
}

export function ExportMenu({ colors, disabled }: ExportMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleExportJson = () => {
    try {
      const json = exportAsJson(colors);
      downloadFile(json, 'palette.json', 'application/json');
      setIsOpen(false);
    } catch (error) {
      console.error('JSON 내보내기 실패:', error);
      alert('JSON 내보내기에 실패했습니다.');
    }
  };

  const handleExportCss = () => {
    try {
      const css = exportAsCss(colors);
      downloadFile(css, 'palette.css', 'text/css');
      setIsOpen(false);
    } catch (error) {
      console.error('CSS 내보내기 실패:', error);
      alert('CSS 내보내기에 실패했습니다.');
    }
  };

  const handleExportImage = () => {
    try {
      // Create a canvas to draw the palette
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        alert('Canvas를 생성할 수 없습니다.');
        return;
      }

      const colorHeight = 100;
      canvas.width = 800;
      canvas.height = colors.length * colorHeight;

      colors.forEach((color, index) => {
        // Draw color
        ctx.fillStyle = color.hex;
        ctx.fillRect(0, index * colorHeight, 600, colorHeight);

        // Draw text
        ctx.fillStyle = '#000000';
        ctx.fillRect(600, index * colorHeight, 200, colorHeight);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(color.hex, 620, index * colorHeight + 40);
        ctx.font = '16px sans-serif';
        ctx.fillText(
          `RGB: ${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b}`,
          620,
          index * colorHeight + 70
        );
      });

      canvas.toBlob((blob) => {
        if (blob) {
          downloadFile(blob, 'palette.png', 'image/png');
        } else {
          alert('이미지 생성에 실패했습니다.');
        }
      });

      setIsOpen(false);
    } catch (error) {
      console.error('이미지 내보내기 실패:', error);
      alert('이미지 내보내기에 실패했습니다.');
    }
  };

  const handleCopyAll = async () => {
    try {
      const text = colors.map((c) => c.hex).join('\n');
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => {
        setCopySuccess(false);
        setIsOpen(false);
      }, 1500);
    } catch (error) {
      console.error('복사 실패:', error);
      alert('클립보드 복사에 실패했습니다.');
    }
  };

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled}
        className="gap-2"
      >
        <Download className="w-4 h-4" />
        내보내기
      </Button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 z-50 w-56 rounded-md border border-gray-200 bg-white p-1 shadow-lg">
            <button
              onClick={handleCopyAll}
              className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-sm hover:bg-gray-100 transition-colors text-left"
            >
              {copySuccess ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span className={copySuccess ? 'text-green-600' : ''}>
                {copySuccess ? '복사 완료!' : '전체 색상 복사'}
              </span>
            </button>
            <div className="my-1 border-t border-gray-200" />
            <button
              onClick={handleExportJson}
              className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-sm hover:bg-gray-100 transition-colors text-left"
            >
              <FileJson className="w-4 h-4" />
              JSON으로 내보내기
            </button>
            <button
              onClick={handleExportCss}
              className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-sm hover:bg-gray-100 transition-colors text-left"
            >
              <FileCode className="w-4 h-4" />
              CSS로 내보내기
            </button>
            <button
              onClick={handleExportImage}
              className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-sm hover:bg-gray-100 transition-colors text-left"
            >
              <ImageIcon className="w-4 h-4" />
              이미지로 내보내기
            </button>
          </div>
        </>
      )}
    </div>
  );
}

