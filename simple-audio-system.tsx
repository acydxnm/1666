// 简化的音频系统 - 避免bug，确保稳定运行

import React, { useState } from 'react';

export interface SimpleAudioSettings {
  enabled: boolean;
  volume: number;
}

export const SimpleAudioControls: React.FC = () => {
  const [settings, setSettings] = useState<SimpleAudioSettings>({
    enabled: true,
    volume: 0.5
  });

  const toggleEnabled = () => {
    setSettings(prev => ({ ...prev, enabled: !prev.enabled }));
  };

  const changeVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setSettings(prev => ({ ...prev, volume: newVolume }));
  };

  return (
    <div style={{ 
      padding: '15px', 
      background: 'var(--panel)', 
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.1)',
      margin: '10px 0'
    }}>
      <h4 style={{ margin: '0 0 15px 0', color: 'var(--text)', fontSize: '14px' }}>
        🎵 音频设置
      </h4>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px', 
          color: 'var(--text)',
          fontSize: '12px',
          cursor: 'pointer'
        }}>
          <input
            type="checkbox"
            checked={settings.enabled}
            onChange={toggleEnabled}
            style={{ width: '16px', height: '16px' }}
          />
          <span>启用音效</span>
        </label>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ 
          display: 'block', 
          marginBottom: '8px', 
          color: 'var(--text)',
          fontSize: '12px'
        }}>
          音量: {Math.round(settings.volume * 100)}%
        </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={settings.volume}
          onChange={changeVolume}
          disabled={!settings.enabled}
          style={{ 
            width: '100%', 
            height: '6px',
            background: settings.enabled ? 'var(--accent)' : '#666'
          }}
        />
      </div>

      <div style={{ 
        fontSize: '11px', 
        color: 'var(--muted)',
        fontStyle: 'italic',
        textAlign: 'center'
      }}>
        简化音频系统 - 稳定可靠
      </div>
    </div>
  );
};

// 简单的音效播放函数
export const playSimpleSound = (type: 'click' | 'success' | 'failure' | 'levelup') => {
  try {
    // 使用Web Audio API创建简单的音效
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // 根据音效类型设置不同频率和时长
    switch (type) {
      case 'click':
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.stop(audioContext.currentTime + 0.1);
        break;
      case 'success':
        oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.stop(audioContext.currentTime + 0.3);
        break;
      case 'failure':
        oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        oscillator.stop(audioContext.currentTime + 0.5);
        break;
      case 'levelup':
        oscillator.frequency.setValueAtTime(2000, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
        oscillator.stop(audioContext.currentTime + 0.8);
        break;
    }
    
    oscillator.start(audioContext.currentTime);
  } catch (error) {
    // 静默处理音频错误
    console.debug('音频播放失败:', error);
  }
};