export type WaveformType = 'linear' | 'radial';

export type TitlePosition = 'top' | 'bottom' | 'center';

export interface WaveformConfig {
  type: WaveformType;
  barWidth: number;
  barSpacing: number;
  borderRadius: number;
  padding: number;
  backgroundColor: string;
  colors: string[];
  canvasWidth: number;
  canvasHeight: number;
  // Radial-specific
  innerRadius: number;
  rotation: number;
  // Title
  title: string;
  titleColor: string;
  titleSize: number;
  titleFont: string;
  titlePosition: TitlePosition;
}

export interface ColorPreset {
  name: string;
  colors: string[];
}

export const DEFAULT_CONFIG: WaveformConfig = {
  type: 'linear',
  barWidth: 3,
  barSpacing: 1,
  borderRadius: 1,
  padding: 40,
  backgroundColor: '#ffffff',
  colors: ['#0066ff', '#00ccff', '#00ffcc'],
  canvasWidth: 1200,
  canvasHeight: 600,
  innerRadius: 80,
  rotation: 0,
  title: '',
  titleColor: '#333333',
  titleSize: 24,
  titleFont: 'Arial',
  titlePosition: 'bottom',
};

export const COLOR_PRESETS: ColorPreset[] = [
  { name: 'Ocean', colors: ['#0066ff', '#00ccff', '#00ffcc'] },
  { name: 'Sunset', colors: ['#ff006e', '#ff4d00', '#ffbe0b'] },
  { name: 'Neon', colors: ['#ff00ff', '#00ffff', '#39ff14'] },
  { name: 'Warm', colors: ['#ff6b6b', '#ffa06b', '#ffd93d'] },
  { name: 'Cool', colors: ['#4361ee', '#3a0ca3', '#7209b7'] },
  { name: 'Monochrome', colors: ['#222222', '#666666', '#aaaaaa'] },
  { name: 'Fire', colors: ['#590d22', '#a4133c', '#ff4d6d', '#ff8fa3'] },
  { name: 'Forest', colors: ['#004b23', '#006400', '#38b000', '#9ef01a'] },
  { name: 'Candy', colors: ['#f72585', '#b5179e', '#7209b7', '#560bad', '#480ca8'] },
  { name: 'Gold', colors: ['#6b4226', '#b8860b', '#daa520', '#ffd700'] },
];
