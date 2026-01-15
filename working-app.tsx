import React, { useState, useEffect } from 'react';

// 基本类型定义
type TabKey = '修炼' | '设置';

// 简化的状态类型
interface SimpleState {
  xiuwei: number;
  lingshi: number;
  playerName: string;
  realmIndex: number;
}

function formatNumber(n: number) {
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(Math.floor(n));
}

function getRealmName(realmIndex: number) {
  const realms = ['炼气期', '筑基期', '金丹期', '元婴期', '化神期', '炼虚期', '合体期', '大乘期', '渡劫期', '真仙期'];
  return realms[realmIndex] || '未知境界';
}

// 简化的 Avatar 组件
function Avatar({ state, onAvatarClick }: { state: SimpleState; onAvatarClick: () => void }) {
  return (
    <div onClick={onAvatarClick} style={{ cursor: 'pointer', textAlign: 'center' }}>
      <div style={{ 
        width: 60, 
        height: 60, 
        borderRadius: '50%', 
        background: '#2d3748', 
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '12px'
      }}>
        {state.playerName || '修真者'}
      </div>
    </div>
  );
}

function WorkingApp() {
  const [tab, setTab] = useState<TabKey>('修炼');
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [showNameEdit, setShowNameEdit] = useState(false);
  const [tempPlayerName, setTempPlayerName] = useState('修真者');
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  // 简化的状态
  const [state, setState] = useState<SimpleState>({
    xiuwei: 1000,
    lingshi: 100,
    playerName: '修真者',
    realmIndex: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
      // 简化的游戏逻辑
      setState(prev => ({
        ...prev,
        xiuwei: prev.xiuwei + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setTempPlayerName(state.playerName || '修真者');
  }, [state.playerName]);

  const updatePlayerName = (name: string) => {
    setState(prev => ({ ...prev, playerName: name.trim() || '修真者' }));
    setShowNameEdit(false);
  };

  return (
    <div style={{ 
      background: '#000511', 
      color: '#f8fafc', 
      minHeight: '100vh',
      fontFamily: 'ui-sans-serif, system-ui, sans-serif'
    }}>
      {/* 顶部状态栏 */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '10px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div>
          <button 
            onClick={() => setShowNameEdit(!showNameEdit)}
            style={{ 
              background: 'rgba(255,255,255,0.1)', 
              color: 'white', 
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '5px 10px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {state.playerName || '修真者'} ▼
          </button>
          {showNameEdit && (
            <div style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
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
                  color: 'white'
                }}
              />
              <button 
                onClick={() => updatePlayerName(tempPlayerName)}
                style={{ 
                  background: '#60a5fa', 
                  color: 'white', 
                  border: 'none',
                  padding: '4px 12px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                确定
              </button>
            </div>
          )}
        </div>
        
        <div>
          {new Date(currentTime).toLocaleTimeString()}
        </div>
        
        <div>
          <Avatar state={state} onAvatarClick={() => setShowAvatarModal(true)} />
        </div>
      </div>

      {/* 主要内容区域 */}
      <div style={{ padding: '20px' }}>
        <div style={{ 
          background: 'rgba(255,255,255,0.04)', 
          padding: '20px', 
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <h2>修真状态</h2>
          <div>境界：{getRealmName(state.realmIndex)}</div>
          <div>修为：{formatNumber(state.xiuwei)}</div>
          <div>灵石：{formatNumber(state.lingshi)}</div>
          <div>修炼年：{formatNumber(state.xiuwei / 100)}</div>
        </div>

        {tab === '修炼' && (
          <div style={{ textAlign: 'center' }}>
            <h3>修炼中...</h3>
            <p>每秒修为 +1</p>
          </div>
        )}
        
        {tab === '设置' && (
          <div>
            <h3>设置</h3>
            <button 
              onClick={() => alert('头像自定义功能已添加到右上角头像点击')}
              style={{ 
                background: 'rgba(255,255,255,0.1)', 
                color: 'white', 
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '10px 20px',
                borderRadius: '4px',
                cursor: 'pointer',
                margin: '5px'
              }}
            >
              自定义头像
            </button>
          </div>
        )}
      </div>

      {/* 底部标签栏 */}
      <div style={{ 
        position: 'fixed', 
        bottom: 0, 
        left: 0, 
        right: 0,
        background: 'rgba(0,5,17,0.9)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        justifyContent: 'center'
      }}>
        {(['修炼', '设置'] as TabKey[]).map((t) => (
          <button
            key={t}
            style={{ 
              padding: '15px 30px',
              background: tab === t ? '#60a5fa' : 'transparent',
              color: 'white',
              border: 'none',
              cursor: 'pointer'
            }}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* 头像自定义模态框 */}
      {showAvatarModal && (
        <div 
          style={{ 
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onClick={() => setShowAvatarModal(false)}
        >
          <div 
            style={{ 
              background: '#1a202c', 
              padding: '20px', 
              borderRadius: '8px',
              minWidth: '300px'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginTop: 0, color: 'white' }}>自定义头像</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['青年修士', '女仙子', '老道士', '魔修', '佛修', '剑仙', '丹师', '阵法师'].map((style) => (
                <button
                  key={style}
                  style={{ 
                    padding: '10px',
                    background: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                  onClick={() => {
                    alert(`选择了头像样式: ${style}`);
                    setShowAvatarModal(false);
                  }}
                >
                  {style}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
              <button 
                onClick={() => setShowAvatarModal(false)}
                style={{ 
                  background: 'transparent', 
                  color: 'white', 
                  border: '1px solid rgba(255,255,255,0.2)',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WorkingApp;