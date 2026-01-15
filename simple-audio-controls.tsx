import React, { useState, useEffect } from 'react';

export const SimpleAudioControls: React.FC = () => {
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [volume, setVolume] = useState(0.5);

  return (
    <div style={{ 
      padding: '15px', 
      background: 'var(--panel)', 
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      <h4 style={{ margin: '0 0 15px 0', color: 'var(--text)' }}>音频控制</h4>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text)' }}>
          <input
            type="checkbox"
            checked={audioEnabled}
            onChange={(e) => setAudioEnabled(e.target.checked)}
          />
          <span>启用音频</span>
        </label>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text)' }}>
          音量: {Math.round(volume * 100)}%
        </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          disabled={!audioEnabled}
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
        完整音频功能开发中...
      </div>
    </div>
  );
};