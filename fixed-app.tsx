import React, { useState, useEffect } from 'react';
import { defaultState, GameState } from './state';
import { gameReducer } from './reducer';
import { formatWan } from './format';
import { secureSave, secureLoad } from './secure-persist';
import { SimpleAudioControls, playSimpleSound } from './simple-audio-system';

type TabKey = '修炼' | '储物' | '设置';

function formatNumber(n: number) {
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(Math.floor(n));
}

function getLevel(xiuwei: number) {
  return Math.floor(xiuwei / 1000) + 1;
}

function getRealmName(realmIndex: number) {
  const realms = ['炼气期', '筑基期', '金丹期', '元婴期', '化神期', '炼虚期', '合体期', '大乘期', '渡劫期', '真仙期'];
  return realms[realmIndex] || '未知境界';
}

function Avatar({ state, onAvatarClick }: { state: GameState; onAvatarClick: () => void }) {
  return (
    <div onClick={onAvatarClick} style={{ cursor: 'pointer' }}>
      <svg width="60" height="60" viewBox="0 0 120 120" style={{ margin: '0 auto', display: 'block' }}>
        <circle cx="60" cy="60" r="55" fill="#2d3748" stroke="#4a5568" strokeWidth="2"/>
        <ellipse cx="60" cy="85" rx="25" ry="20" fill="#2d3748" stroke="#1a202c" strokeWidth="1"/>
        <circle cx="60" cy="45" r="15" fill="#fdbcb4" stroke="#8b7355" strokeWidth="1"/>
        <text x="60" y="50" textAnchor="middle" fill="white" fontSize="10">{state.playerName?.[0] || '修'}</text>
      </svg>
    </div>
  );
}

export function FixedApp() {
  const [tab, setTab] = useState<TabKey>('修炼');
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [showNameEdit, setShowNameEdit] = useState(false);
  const [tempPlayerName, setTempPlayerName] = useState('修真者');
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  const [state, dispatch] = React.useReducer(gameReducer, defaultState());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
      dispatch({ type: 'TICK', nowMs: Date.now() });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const saveTimer = setInterval(() => {
      secureSave(state);
    }, 30000);
    return () => clearInterval(saveTimer);
  }, [state]);

  useEffect(() => {
    const saved = secureLoad();
    if (saved) {
      dispatch({ type: 'IMPORT_SAVE', saveText: JSON.stringify(saved) });
    }
  }, []);

  useEffect(() => {
    setTempPlayerName(state.playerName || '修真者');
  }, [state.playerName]);

  const realm = state.realms[state.realmIndex];
  const nextRealm = state.realms[state.realmIndex + 1];
  const pct = Math.min(100, ((state.xiuwei - realm.needXiuwei) / (nextRealm.needXiuwei - realm.needXiuwei)) * 100);

  return (
    <div className="app">
      {/* 顶部状态栏 */}
      <div className="header">
        <div className="header-left">
          <div className="player-name-section">
            <button 
              className="nameEditBtn"
              onClick={() => setShowNameEdit(!showNameEdit)}
            >
              {state.playerName || '修真者'} ▼
            </button>
            {showNameEdit && (
              <div className="nameEditPanel">
                <input
                  type="text"
                  value={tempPlayerName}
                  onChange={(e) => setTempPlayerName(e.target.value)}
                  placeholder="输入道号"
                  style={{
                    padding: '4px 8px',
                    borderRadius: 4,
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.1)',
                    color: 'var(--text)',
                    marginRight: 8
                  }}
                />
                <button 
                  className="btn btnPrimary"
                  onClick={() => {
                    dispatch({ type: 'UPDATE_PLAYER_NAME', name: tempPlayerName.trim() || '修真者' });
                    setShowNameEdit(false);
                  }}
                >
                  确定
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="header-center">
          <div className="timer">{new Date(currentTime).toLocaleTimeString()}</div>
        </div>
        
        <div className="header-right">
          <Avatar state={state} onAvatarClick={() => setShowAvatarModal(true)} />
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="mainContent">
        {tab === '修炼' && (
          <div className="panel progressPanel">
            <div className="progress-header">
              <div className="realm-info">
                <div className="realm-name">{getRealmName(state.realmIndex)}</div>
                <div className="level-info">第{getLevel(state.xiuwei)}层</div>
              </div>
              <div className="progress-text">
                <div>修为：{formatNumber(state.xiuwei)} / {formatNumber(nextRealm?.needXiuwei ?? Infinity)}</div>
              </div>
            </div>
            
            <div className="progress-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${pct}%` }}
                >
                  <div className="progress-glow"/>
                </div>
              </div>
              <div className="progress-percentage">{pct.toFixed(1)}%</div>
            </div>
          </div>
        )}
        
        {tab === '储物' && (
          <div className="panel">
            <h3>储物袋</h3>
            <div>灵石：{formatWan(state.lingshi)}</div>
            <div>声望：{formatWan(state.shengwang)}</div>
          </div>
        )}
        
        {tab === '设置' && (
          <div className="panel">
            <h3>设置</h3>
            <div className="item">
              <div className="itemTitle">界面自定义</div>
              <div className="itemSub">个性化您的游戏界面</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
                <button 
                  className="btn"
                  onClick={() => alert('头像自定义功能已添加到右上角头像点击')}
                >
                  自定义头像
                </button>
                <button 
                  className="btn"
                  onClick={() => {
                    const gmCode = prompt('请输入GM码：');
                    if (gmCode === 'lw2b') {
                      alert('GM模式已激活！');
                      // 这里可以添加GM功能
                    } else {
                      alert('GM码错误！');
                    }
                  }}
                >
                  GM验证
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 底部标签栏 */}
      <div className="tabs">
        {(['修炼', '储物', '设置'] as TabKey[]).map((t) => (
          <button
            key={t}
            className={'tab ' + (tab === t ? 'tabActive' : '')}
            onClick={() => { playSimpleSound('click'); setTab(t); }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* 头像自定义模态框 */}
      {showAvatarModal && (
        <div className="modal-overlay" onClick={() => setShowAvatarModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>自定义头像</h3>
            <div className="avatar-selection">
              {['青年修士', '女仙子', '老道士', '魔修', '佛修', '剑仙', '丹师', '阵法师'].map((style) => (
                <div
                  key={style}
                  className={`avatar-option ${state.avatarStyle === style ? 'selected' : ''}`}
                  onClick={() => {
                    dispatch({ type: 'UPDATE_AVATAR_STYLE', style });
                    setShowAvatarModal(false);
                  }}
                >
                  {style}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
              <button className="btn" onClick={() => setShowAvatarModal(false)}>取消</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}