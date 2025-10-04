export interface Color {
  id: string;
  hex: string;
  rgb: {
    r: number;
    g: number;
    b: number;
  };
  population?: number;
  percentage?: number;
}

export interface Palette {
  id: string;
  colors: Color[];
  imageUrl: string;
  createdAt: Date;
  name?: string;
}

export interface ExportFormat {
  type: 'json' | 'css' | 'image';
  data: string | Blob;
}

