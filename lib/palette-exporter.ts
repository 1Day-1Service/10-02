import { Color } from '@/types/palette';

export function exportAsJson(colors: Color[]): string {
  const exportData = {
    palette: colors.map((color) => ({
      hex: color.hex,
      rgb: `rgb(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})`,
      percentage: color.percentage,
    })),
    generatedAt: new Date().toISOString(),
  };

  return JSON.stringify(exportData, null, 2);
}

export function exportAsCss(colors: Color[]): string {
  let css = ':root {\n';
  
  colors.forEach((color, index) => {
    css += `  --color-${index + 1}: ${color.hex};\n`;
    css += `  --color-${index + 1}-rgb: ${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b};\n`;
  });
  
  css += '}\n';
  
  return css;
}

export async function exportAsPng(
  colors: Color[],
  canvasRef: HTMLCanvasElement
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvasRef.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('이미지 생성에 실패했습니다.'));
      }
    }, 'image/png');
  });
}

export function downloadFile(content: string | Blob, filename: string, type: string) {
  const blob = typeof content === 'string' 
    ? new Blob([content], { type }) 
    : content;
    
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

