// 自定义主题系统
export interface CustomTheme {
  backgroundType: 'gradient' | 'image' | 'solid';
  backgroundColor1?: string;
  backgroundColor2?: string;
  backgroundImage?: string;
  meditatingImage?: string;
  avatarImage?: string;
  primaryColor?: string;
  secondaryColor?: string;
  textColor?: string;
  borderColor?: string;
  panelOpacity?: number;
  borderRadius?: number;
}

export const presetThemes: Record<string, CustomTheme> = {
  '默认仙侠': {
    backgroundType: 'gradient',
    backgroundColor1: '#87CEEB',
    backgroundColor2: '#E0F6FF',
    primaryColor: '#4A90E2',
    secondaryColor: '#50C878',
    textColor: '#333333',
    borderColor: '#D4AF37',
    panelOpacity: 0.95,
    borderRadius: 12
  },
  '暗夜魔尊': {
    backgroundType: 'gradient',
    backgroundColor1: '#1a1a2e',
    backgroundColor2: '#16213e',
    primaryColor: '#e94560',
    secondaryColor: '#533483',
    textColor: '#f5f5f5',
    borderColor: '#ff6b6b',
    panelOpacity: 0.9,
    borderRadius: 8
  },
  '青莲剑仙': {
    backgroundType: 'gradient',
    backgroundColor1: '#667eea',
    backgroundColor2: '#764ba2',
    primaryColor: '#00d2ff',
    secondaryColor: '#3a7bd5',
    textColor: '#ffffff',
    borderColor: '#00d2ff',
    panelOpacity: 0.85,
    borderRadius: 16
  }
};

export function applyCustomTheme(theme: CustomTheme): void {
  const root = document.documentElement;
  
  if (theme.backgroundType === 'gradient' && theme.backgroundColor1 && theme.backgroundColor2) {
    document.body.style.background = `linear-gradient(135deg, ${theme.backgroundColor1}, ${theme.backgroundColor2})`;
  } else if (theme.backgroundType === 'image' && theme.backgroundImage) {
    document.body.style.background = `url(${theme.backgroundImage}) center/cover`;
  } else if (theme.backgroundType === 'solid' && theme.backgroundColor1) {
    document.body.style.background = theme.backgroundColor1;
  }
  
  if (theme.primaryColor) root.style.setProperty('--accent', theme.primaryColor);
  if (theme.secondaryColor) root.style.setProperty('--ok', theme.secondaryColor);
  if (theme.textColor) root.style.setProperty('--text', theme.textColor);
  if (theme.borderColor) root.style.setProperty('--gold', theme.borderColor);
  if (theme.panelOpacity) root.style.setProperty('--panel', `rgba(255,255,255,${theme.panelOpacity})`);
  if (theme.borderRadius) root.style.setProperty('--radius', `${theme.borderRadius}px`);
}

export function saveCustomTheme(theme: CustomTheme): void {
  localStorage.setItem('customTheme', JSON.stringify(theme));
}

export function loadCustomTheme(): CustomTheme {
  try {
    const saved = localStorage.getItem('customTheme');
    return saved ? JSON.parse(saved) : presetThemes['默认仙侠'];
  } catch {
    return presetThemes['默认仙侠'];
  }
}

export function handleImageUpload(file: File, callback: (dataUrl: string) => void): void {
  const reader = new FileReader();
  reader.onload = (e) => {
    if (e.target?.result) {
      callback(e.target.result as string);
    }
  };
  reader.readAsDataURL(file);
}