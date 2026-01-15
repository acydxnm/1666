import React, { useState, useEffect } from 'react';

type TabKey = '修炼' | '储物' | '灵根' | '功法' | '洞府' | '仙缘' | '丹药' | '装备' | '宠物' | '秘籍' | '历练' | '活动' | '门派' | '成就' | '任务' | '闯关' | '日志' | '设置';

interface GameState {
  playerName: string;
  xiuwei: number;
  lingshi: number;
  shengwang: number;
  yearsCultivated: number;
  realmIndex: number;
  avatarStyle: string;
}

function formatNumber(n: number) {
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(Math.floor(n));
}

function getRealmName(realmIndex: number) {
  const realms = ['炼气期', '筑基期', '金丹期', '元婴期', '化神期', '炼虚期', '合体期', '大乘期', '渡劫期', '真仙期'];
  return realms[realmIndex] || '未知境界';
}

function getLevel(xiuwei: number) {
  return Math.floor(xiuwei / 1000) + 1;
}

// 修仙日志组件
function CultivationLog({ state }: { state: GameState }) {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const initialLogs = [
      `[${new Date().toLocaleTimeString()}] 开始了修真之路`,
      `[${new Date().toLocaleTimeString()}] 当前境界：${getRealmName(state.realmIndex)}`,
      `[${new Date().toLocaleTimeString()}] 修为：${formatNumber(state.xiuwei)}`
    ];
    setLogs(initialLogs);

    const interval = setInterval(() => {
      const randomEvents = [
        `感悟天地，修为有所精进`,
        `吐纳练气，心境更加清明`,
        `观摩古籍，领悟新的道理`,
        `打坐冥想，灵力缓缓增长`
      ];
      
      const randomEvent = randomEvents[Math.floor(Math.random() * randomEvents.length)];
      const newLog = `[${new Date().toLocaleTimeString()}] ${randomEvent}`;
      
      setLogs(prev => [...prev.slice(-19), newLog]);
    }, 5000);

    return () => clearInterval(interval);
  }, [state]);

  return (
    <div style={{ 
      background: 'rgba(255,255,255,0.05)', 
      padding: '20px', 
      borderRadius: '8px',
      color: 'white'
    }}>
      <h3>修仙日志</h3>
      <div style={{
        background: 'rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px',
        padding: '15px',
        height: '300px',
        overflowY: 'auto',
        fontFamily: 'Consolas, monospace',
        fontSize: '13px',
        lineHeight: '1.5'
      }}>
        {logs.map((log, index) => (
          <div 
            key={index}
            style={{
              color: index === logs.length - 1 ? '#60a5fa' : 'rgba(248,250,252,0.8)',
              marginBottom: '8px'
            }}
          >
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MediumApp() {
  const [tab, setTab] = useState<TabKey>('修炼');
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [showNameEdit, setShowNameEdit] = useState(false);
  const [tempPlayerName, setTempPlayerName] = useState('修真者');
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  // 模拟游戏状态
  const [state, setState] = useState<GameState>({
    playerName: '修真者',
    xiuwei: 12500,
    lingshi: 8500,
    shengwang: 120,
    yearsCultivated: 45,
    realmIndex: 1,
    avatarStyle: '青年修士'
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
      setState(prev => ({ ...prev, xiuwei: prev.xiuwei + 10 }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pct = Math.min(100, ((state.xiuwei - 2000) / (28000 - 2000)) * 100);

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #000511, #0a0f1f)', 
      color: '#f8fafc', 
      minHeight: '100vh',
      fontFamily: 'ui-sans-serif, system-ui, sans-serif'
    }}>
      {/* 顶部状态栏 */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '15px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(0,0,0,0.3)'
      }}>
        <div>
          <button 
            onClick={() => setShowNameEdit(!showNameEdit)}
            style={{ 
              background: 'rgba(255,255,255,0.1)', 
              color: 'white', 
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '8px 12px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {state.playerName} ▼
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
                onClick={() => {
                  setState(prev => ({ ...prev, playerName: tempPlayerName.trim() || '修真者' }));
                  setShowNameEdit(false);
                }}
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
          <button 
            onClick={() => setShowAvatarModal(true)}
            style={{ 
              width: 50, 
              height: 50, 
              borderRadius: '50%', 
              background: '#2d3748', 
              border: '2px solid #4a5568',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            {state.playerName[0]}
          </button>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div style={{ padding: '20px' }}>
        {tab === '修炼' && (
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '20px', 
            borderRadius: '8px'
          }}>
            <h2 style={{ color: '#60a5fa' }}>修炼</h2>
            <div>境界：{getRealmName(state.realmIndex)} - 第{getLevel(state.xiuwei)}层</div>
            <div>修为：{formatNumber(state.xiuwei)} / 28,000</div>
            <div style={{ marginTop: '10px' }}>
              <div style={{ 
                width: '100%', 
                height: '20px', 
                background: 'rgba(255,255,255,0.1)', 
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${pct}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, #60a5fa, #3b82f6)',
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
              <div style={{ textAlign: 'center', marginTop: '5px' }}>{pct.toFixed(1)}%</div>
            </div>
          </div>
        )}
        
        {tab === '储物' && (
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '20px', 
            borderRadius: '8px'
          }}>
            <h2>储物袋</h2>
            <div>灵石：{formatNumber(state.lingshi)}</div>
            <div>声望：{formatNumber(state.shengwang)}</div>
            <div>修炼年：{formatNumber(state.yearsCultivated)}</div>
          </div>
        )}
        
        {tab === '日志' && <CultivationLog state={state} />}
        
        {tab === '设置' && (
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '20px', 
            borderRadius: '8px'
          }}>
            <h2>设置</h2>
            <div style={{ marginBottom: '15px' }}>
              <h3>界面自定义</h3>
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
              <button 
                onClick={() => {
                  const gmCode = prompt('请输入GM码：');
                  if (gmCode === 'lw2b') {
                    alert('GM模式已激活！获得100万资源');
                    setState(prev => ({
                      ...prev,
                      lingshi: prev.lingshi + 1000000,
                      xiuwei: prev.xiuwei + 1000000
                    }));
                  } else {
                    alert('GM码错误！');
                  }
                }}
                style={{ 
                  background: 'rgba(251,191,36,0.1)', 
                  color: '#fbbf24', 
                  border: '1px solid rgba(251,191,36,0.2)',
                  padding: '10px 20px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  margin: '5px'
                }}
              >
                GM验证
              </button>
            </div>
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
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {(['修炼', '储物', '灵根', '功法', '洞府', '仙缘', '丹药', '装备', '宠物', '秘籍', '历练', '活动', '门派', '成就', '任务', '闯关', '日志', '设置'] as TabKey[]).map((t) => (
          <button
            key={t}
            style={{ 
              padding: '12px 16px',
              background: tab === t ? '#60a5fa' : 'transparent',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '12px'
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
                    setState(prev => ({ ...prev, avatarStyle: style }));
                    setShowAvatarModal(false);
                    alert(`选择了头像样式: ${style}`);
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