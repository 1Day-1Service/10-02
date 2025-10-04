'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  isLoading?: boolean;
}

export function ImageUploader({ onImageUpload, isLoading }: ImageUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onImageUpload(acceptedFiles[0]);
      }
    },
    [onImageUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp'],
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5MB
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        'border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all',
        'hover:border-primary hover:bg-accent/50',
        isDragActive && 'border-primary bg-accent/50',
        isLoading && 'opacity-50 cursor-not-allowed',
        !isDragActive && 'border-muted-foreground/25'
      )}
    >
      <input {...getInputProps()} disabled={isLoading} />
      <div className="flex flex-col items-center gap-4">
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
            <p className="text-sm text-muted-foreground">색상을 추출하는 중...</p>
          </>
        ) : (
          <>
            {isDragActive ? (
              <ImageIcon className="w-12 h-12 text-primary" />
            ) : (
              <Upload className="w-12 h-12 text-muted-foreground" />
            )}
            <div>
              <p className="text-lg font-medium mb-2">
                {isDragActive ? '이미지를 여기에 놓으세요' : '이미지를 드래그하거나 클릭하세요'}
              </p>
              <p className="text-sm text-muted-foreground">
                PNG, JPG, WEBP (최대 5MB)
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

