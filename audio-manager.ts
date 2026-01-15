// 音频管理系统

import { Sound, AudioSettings, soundEffects, backgroundMusic, defaultAudioSettings } from './audio-data';

export class AudioManager {
  private audioContext: AudioContext;
  private soundBuffers: Map<string, AudioBuffer> = new Map();
  private activeSources: Map<string, AudioBufferSourceNode> = new Map();
  private gainNodes: Map<string, GainNode> = new Map();
  private settings: AudioSettings;
  private musicSource: AudioBufferSourceNode | null = null;
  private musicGainNode: GainNode | null = null;

  constructor() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (error) {
      console.warn('音频上下文创建失败:', error);
      throw new Error('音频系统不支持');
    }
    this.settings = { ...defaultAudioSettings };
    this.loadSettings();
    
    // 延迟初始化音频，避免阻塞页面加载
    setTimeout(() => {
      this.initializeAudio().catch(error => {
        console.warn('音频初始化失败:', error);
      });
    }, 100);
  }

  // 加载本地设置
  private loadSettings(): void {
    try {
      const saved = localStorage.getItem('audioSettings');
      if (saved) {
        this.settings = { ...this.settings, ...JSON.parse(saved) };
      }
    } catch (error) {
      console.warn('无法加载音频设置:', error);
    }
  }

  // 保存设置到本地
  private saveSettings(): void {
    try {
      localStorage.setItem('audioSettings', JSON.stringify(this.settings));
    } catch (error) {
      console.warn('无法保存音频设置:', error);
    }
  }

  // 初始化音频系统
  private async initializeAudio(): Promise<void> {
    try {
      // 预加载所有音效和音乐
      const allSounds = [...soundEffects, ...backgroundMusic];
      
      for (const sound of allSounds) {
        await this.loadSound(sound);
      }

      // 如果启用了背景音乐，开始播放默认音乐
      if (this.settings.musicEnabled && this.settings.currentBackgroundMusic) {
        this.playBackgroundMusic(this.settings.currentBackgroundMusic);
      }
    } catch (error) {
      console.warn('音频初始化失败:', error);
    }
  }

  // 加载单个音频文件
  private async loadSound(sound: Sound): Promise<void> {
    try {
      // 对于base64数据，直接解码
      if (sound.url.startsWith('data:')) {
        const base64Data = sound.url.split(',')[1];
        const binaryString = atob(base64Data);
        const bytes = new Uint8Array(binaryString.length);
        
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        
        const audioBuffer = await this.audioContext.decodeAudioData(bytes.buffer);
        this.soundBuffers.set(sound.id, audioBuffer);
      }
    } catch (error) {
      console.warn(`加载音频 ${sound.id} 失败:`, error);
    }
  }

  // 播放音效
  public playSound(soundId: string, volume?: number): void {
    if (!this.settings.effectsEnabled) return;

    const sound = soundEffects.find(s => s.id === soundId);
    if (!sound) return;

    const buffer = this.soundBuffers.get(soundId);
    if (!buffer) return;

    try {
      const source = this.audioContext.createBufferSource();
      const gainNode = this.audioContext.createGain();

      source.buffer = buffer;
      source.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      // 计算最终音量
      const finalVolume = (volume || sound.volume || 1) * 
                         this.settings.effectsVolume * 
                         this.settings.masterVolume;
      
      gainNode.gain.value = Math.max(0, Math.min(1, finalVolume));

      source.start(0);
      this.activeSources.set(soundId, source);
      this.gainNodes.set(soundId, gainNode);

      // 音效播放结束后清理
      source.onended = () => {
        this.activeSources.delete(soundId);
        this.gainNodes.delete(soundId);
      };
    } catch (error) {
      console.warn(`播放音效 ${soundId} 失败:`, error);
    }
  }

  // 播放背景音乐
  public playBackgroundMusic(musicId: string): void {
    if (!this.settings.musicEnabled) return;

    // 停止当前音乐
    this.stopBackgroundMusic();

    const music = backgroundMusic.find(m => m.id === musicId);
    if (!music) return;

    const buffer = this.soundBuffers.get(musicId);
    if (!buffer) return;

    try {
      const source = this.audioContext.createBufferSource();
      const gainNode = this.audioContext.createGain();

      source.buffer = buffer;
      source.loop = music.loop || false;
      source.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      // 计算最终音量
      const finalVolume = (music.volume || 1) * 
                         this.settings.musicVolume * 
                         this.settings.masterVolume;
      
      gainNode.gain.value = Math.max(0, Math.min(1, finalVolume));

      source.start(0);
      this.musicSource = source;
      this.musicGainNode = gainNode;
      this.settings.currentBackgroundMusic = musicId;
      this.saveSettings();

      // 音乐结束事件（如果不循环）
      source.onended = () => {
        if (!source.loop) {
          this.musicSource = null;
          this.musicGainNode = null;
        }
      };
    } catch (error) {
      console.warn(`播放背景音乐 ${musicId} 失败:`, error);
    }
  }

  // 停止背景音乐
  public stopBackgroundMusic(): void {
    if (this.musicSource) {
      try {
        this.musicSource.stop();
      } catch (error) {
        // 可能已经在停止状态
      }
      this.musicSource = null;
      this.musicGainNode = null;
    }
  }

  // 根据类别播放音效
  public playSoundByCategory(category: string): void {
    const categorySounds = soundEffects.filter(s => s.category === category);
    if (categorySounds.length === 0) return;

    // 随机选择一个音效
    const randomSound = categorySounds[Math.floor(Math.random() * categorySounds.length)];
    this.playSound(randomSound.id);
  }

  // 更新音量设置
  public updateVolume(type: 'master' | 'music' | 'effects', value: number): void {
    const clampedValue = Math.max(0, Math.min(1, value));
    
    switch (type) {
      case 'master':
        this.settings.masterVolume = clampedValue;
        break;
      case 'music':
        this.settings.musicVolume = clampedValue;
        break;
      case 'effects':
        this.settings.effectsVolume = clampedValue;
        break;
    }

    // 立即应用音量变化
    this.applyVolumeChanges();
    this.saveSettings();
  }

  // 应用音量变化到当前播放的音频
  private applyVolumeChanges(): void {
    // 更新背景音乐音量
    if (this.musicGainNode && this.settings.currentBackgroundMusic) {
      const music = backgroundMusic.find(m => m.id === this.settings.currentBackgroundMusic);
      if (music) {
        const finalVolume = (music.volume || 1) * 
                           this.settings.musicVolume * 
                           this.settings.masterVolume;
        this.musicGainNode.gain.value = Math.max(0, Math.min(1, finalVolume));
      }
    }

    // 更新当前播放的音效音量
    this.gainNodes.forEach((gainNode, soundId) => {
      const sound = soundEffects.find(s => s.id === soundId);
      if (sound) {
        const finalVolume = (sound.volume || 1) * 
                           this.settings.effectsVolume * 
                           this.settings.masterVolume;
        gainNode.gain.value = Math.max(0, Math.min(1, finalVolume));
      }
    });
  }

  // 切换音乐开关
  public toggleMusic(enabled?: boolean): void {
    this.settings.musicEnabled = enabled !== undefined ? enabled : !this.settings.musicEnabled;
    
    if (!this.settings.musicEnabled) {
      this.stopBackgroundMusic();
    } else if (this.settings.currentBackgroundMusic) {
      this.playBackgroundMusic(this.settings.currentBackgroundMusic);
    }
    
    this.saveSettings();
  }

  // 切换音效开关
  public toggleEffects(enabled?: boolean): void {
    this.settings.effectsEnabled = enabled !== undefined ? enabled : !this.settings.effectsEnabled;
    
    if (!this.settings.effectsEnabled) {
      // 停止所有当前播放的音效
      this.activeSources.forEach(source => {
        try {
          source.stop();
        } catch (error) {
          // 可能已经在停止状态
        }
      });
      this.activeSources.clear();
      this.gainNodes.clear();
    }
    
    this.saveSettings();
  }

  // 获取当前设置
  public getSettings(): AudioSettings {
    return { ...this.settings };
  }

  // 获取可用的背景音乐列表
  public getAvailableMusic(): Sound[] {
    return backgroundMusic.filter(m => this.soundBuffers.has(m.id));
  }

  // 获取可用的音效列表
  public getAvailableSounds(): Sound[] {
    return soundEffects.filter(s => this.soundBuffers.has(s.id));
  }

  // 恢复音频上下文（用于处理浏览器自动播放策略）
  public resumeAudioContext(): void {
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  // 清理资源
  public dispose(): void {
    this.stopBackgroundMusic();
    
    this.activeSources.forEach(source => {
      try {
        source.stop();
      } catch (error) {
        // 忽略错误
      }
    });
    
    this.activeSources.clear();
    this.gainNodes.clear();
    this.soundBuffers.clear();
    
    if (this.audioContext.state !== 'closed') {
      this.audioContext.close();
    }
  }
}

// 全局音频管理器实例
export let audioManager: AudioManager;

// 初始化音频管理器
export function initializeAudio(): AudioManager {
  if (!audioManager) {
    audioManager = new AudioManager();
  }
  return audioManager;
}

// 获取音频管理器
export function getAudioManager(): AudioManager {
  if (!audioManager) {
    audioManager = initializeAudio();
  }
  return audioManager;
}