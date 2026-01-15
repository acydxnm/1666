// 音效和背景音乐系统数据

export interface Sound {
  id: string;
  name: string;
  url: string;
  type: 'effect' | 'music';
  volume?: number;
  loop?: boolean;
  category?: 'click' | 'success' | 'failure' | 'levelup' | 'battle' | 'ambient' | 'background';
}

export interface AudioSettings {
  masterVolume: number;
  musicVolume: number;
  effectsVolume: number;
  musicEnabled: boolean;
  effectsEnabled: boolean;
  currentBackgroundMusic?: string;
}

// 音效数据 - 使用简单的占位符音频
export const soundEffects: Sound[] = [
  // 点击音效
  {
    id: 'click-1',
    name: '点击音效1',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'click',
    volume: 0.3
  },
  {
    id: 'click-2',
    name: '点击音效2',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'click',
    volume: 0.3
  },
  
  // 成功音效
  {
    id: 'success-1',
    name: '成功音效1',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'success',
    volume: 0.5
  },
  {
    id: 'success-2',
    name: '升级音效',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'levelup',
    volume: 0.6
  },
  
  // 失败音效
  {
    id: 'failure-1',
    name: '失败音效',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'failure',
    volume: 0.4
  },
  
  // 战斗音效
  {
    id: 'battle-attack',
    name: '攻击音效',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'battle',
    volume: 0.5
  },
  {
    id: 'battle-defend',
    name: '防御音效',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'battle',
    volume: 0.4
  },
  
  // 修炼音效
  {
    id: 'cultivate',
    name: '修炼音效',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'ambient',
    volume: 0.3
  },
  
  // 获得物品音效
  {
    id: 'item-get',
    name: '获得物品',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'effect',
    category: 'success',
    volume: 0.4
  }
];

// 背景音乐数据 - 使用简单的占位符音频
export const backgroundMusic: Sound[] = [
  {
    id: 'theme-peaceful',
    name: '宁静主题',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'music',
    category: 'background',
    loop: true,
    volume: 0.3
  },
  {
    id: 'theme-cultivation',
    name: '修炼主题',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'music',
    category: 'background',
    loop: true,
    volume: 0.4
  },
  {
    id: 'theme-battle',
    name: '战斗主题',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'music',
    category: 'background',
    loop: true,
    volume: 0.5
  },
  {
    id: 'theme-mystery',
    name: '神秘主题',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'music',
    category: 'background',
    loop: true,
    volume: 0.3
  },
  {
    id: 'theme-victory',
    name: '胜利主题',
    url: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAAAQAEAAEAfAAAQAQABAAgAZGF0YQAAAAA=',
    type: 'music',
    category: 'background',
    loop: true,
    volume: 0.4
  }
];

// 默认音频设置
export const defaultAudioSettings: AudioSettings = {
  masterVolume: 0.7,
  musicVolume: 0.5,
  effectsVolume: 0.6,
  musicEnabled: true,
  effectsEnabled: true,
  currentBackgroundMusic: 'theme-peaceful'
};