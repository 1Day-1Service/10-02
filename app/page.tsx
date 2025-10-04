'use client';

import { useState } from 'react';
import { Palette as PaletteIcon } from 'lucide-react';
import { ImageUploader } from '@/components/palette/image-uploader';
import { PaletteGrid } from '@/components/palette/palette-grid';
import { ExportMenu } from '@/components/palette/export-menu';
import { extractColorsFromImage } from '@/lib/color-extractor';
import { Color } from '@/types/palette';

export default function Home() {
  const [colors, setColors] = useState<Color[]>([]);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleImageUpload = async (file: File) => {
    try {
      setIsLoading(true);
      setError('');

      // Create object URL for the image
      const url = URL.createObjectURL(file);
      setImageUrl(url);

      // Extract colors
      const extractedColors = await extractColorsFromImage(url);
      setColors(extractedColors);
    } catch (err) {
      console.error('Error processing image:', err);
      setError('이미지 처리 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg">
                <PaletteIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  색상 팔레트 생성기
                </h1>
                <p className="text-sm text-gray-500">
                  이미지에서 자동으로 색상을 추출하세요
                </p>
              </div>
            </div>
            <ExportMenu colors={colors} disabled={colors.length === 0} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Image Upload */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-lg font-semibold mb-4">이미지 업로드</h2>
              <ImageUploader
                onImageUpload={handleImageUpload}
                isLoading={isLoading}
              />
              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-md text-sm">
                  {error}
                </div>
              )}
            </div>

            {/* Image Preview */}
            {imageUrl && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-lg font-semibold mb-4">미리보기</h2>
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={imageUrl}
                    alt="Uploaded"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right: Color Palette */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">추출된 팔레트</h2>
              {colors.length > 0 && (
                <span className="text-sm text-muted-foreground">
                  {colors.length}개 색상
                </span>
              )}
            </div>
            <PaletteGrid colors={colors} />
            {colors.length > 0 && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-900">
                  💡 <strong>팁:</strong> 색상 카드를 클릭하면 HEX 코드가 복사됩니다.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="font-semibold mb-2">자동 색상 추출</h3>
            <p className="text-sm text-gray-600">
              이미지에서 주요 색상을 자동으로 분석하고 추출합니다.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl mb-3">📋</div>
            <h3 className="font-semibold mb-2">원클릭 복사</h3>
            <p className="text-sm text-gray-600">
              색상 카드를 클릭하면 HEX 코드가 바로 복사됩니다.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl mb-3">💾</div>
            <h3 className="font-semibold mb-2">다양한 형식</h3>
            <p className="text-sm text-gray-600">
              JSON, CSS, 이미지 등 다양한 형식으로 내보낼 수 있습니다.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t bg-white">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>Made with ❤️ for designers and developers</p>
          <p className="mt-2">2025-10-02 · 1일 1서비스 프로젝트</p>
        </div>
      </footer>
    </main>
  );
}

