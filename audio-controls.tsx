// 音频控制组件

import React, { useState, useEffect } from 'react';
import { getAudioManager, initializeAudio } from './audio-manager';
import { backgroundMusic, AudioSettings } from './audio-data';

interface AudioControlsProps {
  className?: string;
}

export const AudioControls: React.FC<AudioControlsProps> = ({ className = '' }) => {
  const [audioManager, setAudioManager] = useState<AudioManager | null>(null);
  const [settings, setSettings] = useState<AudioSettings | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    try {
      const manager = initializeAudio();
      setAudioManager(manager);
      setSettings(manager.getSettings());
    } catch (error) {
      console.warn('音频初始化失败:', error);
      setAudioError(true);
    }
  }, []);

  const updateVolume = (type: 'master' | 'music' | 'effects', value: number) => {
    if (audioManager) {
      audioManager.updateVolume(type, value);
      setSettings(audioManager.getSettings());
    }
  };

  const toggleMusic = () => {
    if (audioManager && settings) {
      audioManager.toggleMusic();
      setSettings(audioManager.getSettings());
    }
  };

  const toggleEffects = () => {
    if (audioManager && settings) {
      audioManager.toggleEffects();
      setSettings(audioManager.getSettings());
    }
  };

  const playBackgroundMusic = (musicId: string) => {
    if (audioManager) {
      audioManager.playBackgroundMusic(musicId);
      setSettings(audioManager.getSettings());
    }
  };

  const resumeAudio = () => {
    if (audioManager) {
      audioManager.resumeAudioContext();
      // 播放一个测试音效
      audioManager.playSound('click-1');
    }
  };

  if (audioError || !settings) {
    return (
      <div className={`audio-controls ${className}`}>
        <button 
          onClick={resumeAudio}
          className="text-sm px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
          title="启用音频"
        >
          🔊 启用音频
        </button>
      </div>
    );
  }

  return (
    <div className={`audio-controls ${className}`}>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          title="音频设置"
        >
          <span className="text-lg">🎵</span>
          <span className="text-sm">音频</span>
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50 p-4">
            <div className="space-y-4">
              {/* 主音量 */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700 mb-2">
                  <span>主音量</span>
                  <span className="text-gray-500">{Math.round(settings.masterVolume * 100)}%</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.masterVolume * 100}
                  onChange={(e) => updateVolume('master', Number(e.target.value) / 100)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* 音乐音量 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">音乐音量</label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleMusic}
                      className={`px-2 py-1 text-xs rounded ${settings.musicEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
                    >
                      {settings.musicEnabled ? '🔊' : '🔇'}
                    </button>
                    <span className="text-gray-500 text-sm">{Math.round(settings.musicVolume * 100)}%</span>
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.musicVolume * 100}
                  onChange={(e) => updateVolume('music', Number(e.target.value) / 100)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  disabled={!settings.musicEnabled}
                />
              </div>

              {/* 音效音量 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">音效音量</label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={toggleEffects}
                      className={`px-2 py-1 text-xs rounded ${settings.effectsEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
                    >
                      {settings.effectsEnabled ? '🔊' : '🔇'}
                    </button>
                    <span className="text-gray-500 text-sm">{Math.round(settings.effectsVolume * 100)}%</span>
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.effectsVolume * 100}
                  onChange={(e) => updateVolume('effects', Number(e.target.value) / 100)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  disabled={!settings.effectsEnabled}
                />
              </div>

              {/* 背景音乐选择 */}
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">背景音乐</label>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {backgroundMusic.map(music => (
                    <button
                      key={music.id}
                      onClick={() => playBackgroundMusic(music.id)}
                      className={`w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                        settings.currentBackgroundMusic === music.id
                          ? 'bg-purple-100 text-purple-700 border border-purple-300'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                      disabled={!settings.musicEnabled}
                    >
                      <div className="font-medium">{music.name}</div>
                      <div className="text-xs text-gray-500">{music.category}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 测试按钮 */}
              <div className="flex gap-2">
                <button
                  onClick={() => audioManager?.playSound('click-1')}
                  className="flex-1 px-3 py-2 bg-blue-100 text-blue-700 text-sm rounded hover:bg-blue-200 transition-colors"
                  disabled={!settings.effectsEnabled}
                >
                  🔘 测试音效
                </button>
                <button
                  onClick={() => audioManager?.playSoundByCategory('success')}
                  className="flex-1 px-3 py-2 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200 transition-colors"
                  disabled={!settings.effectsEnabled}
                >
                  ✅ 测试成功
                </button>
                <button
                  onClick={() => audioManager?.playSoundByCategory('battle')}
                  className="flex-1 px-3 py-2 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200 transition-colors"
                  disabled={!settings.effectsEnabled}
                >
                  ⚔️ 测试战斗
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 音频触发器Hook
export const useAudioTriggers = () => {
  let audioManager: AudioManager | null = null;
  
  try {
    audioManager = getAudioManager();
  } catch (error) {
    // 音频系统不可用，静默处理
  }

  return {
    playClick: () => {
      try {
        audioManager?.playSoundByCategory('click');
      } catch (error) {
        // 静默处理音频错误
      }
    },
    playSuccess: () => {
      try {
        audioManager?.playSoundByCategory('success');
      } catch (error) {
        // 静默处理音频错误
      }
    },
    playFailure: () => {
      try {
        audioManager?.playSoundByCategory('failure');
      } catch (error) {
        // 静默处理音频错误
      }
    },
    playLevelUp: () => {
      try {
        audioManager?.playSoundByCategory('levelup');
      } catch (error) {
        // 静默处理音频错误
      }
    },
    playBattle: () => {
      try {
        audioManager?.playSoundByCategory('battle');
      } catch (error) {
        // 静默处理音频错误
      }
    },
    playCultivate: () => {
      try {
        audioManager?.playSoundByCategory('ambient');
      } catch (error) {
        // 静默处理音频错误
      }
    },
    playItemGet: () => {
      try {
        audioManager?.playSound('item-get');
      } catch (error) {
        // 静默处理音频错误
      }
    },
    playSound: (soundId: string) => {
      try {
        audioManager?.playSound(soundId);
      } catch (error) {
        // 静默处理音频错误
      }
    },
    playBackgroundMusic: (musicId: string) => {
      try {
        audioManager?.playBackgroundMusic(musicId);
      } catch (error) {
        // 静默处理音频错误
      }
    }
  };
};