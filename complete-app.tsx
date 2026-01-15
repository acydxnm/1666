import React, { useState, useEffect } from 'react';
import { defaultState, GameState } from './state';
import { gameReducer } from './reducer';
import { formatWan } from './format';
import { secureSave, secureLoad } from './secure-persist';
import { SimpleAudioControls, playSimpleSound } from './simple-audio-system';
import { generateSpiritualRoots } from './spiritual-roots-data';
import { generateCultivationMethods } from './cultivation-methods-data';
import { generateCaveDwellings } from './cave-dwelling-data';
import { generatePills } from './pills-data';
import { generateEquipment } from './equipment-data-expanded';
import { generatePets } from './pets-data-expanded';
import { generateSecretManuals } from './secret-manuals-data';
import { generateAchievements } from './achievements-data';
import { generateQuests } from './quests-data';
import { generateSects } from './sects-data';

type TabKey = '修炼' | '储物' | '灵根' | '功法' | '洞府' | '仙缘' | '丹药' | '装备' | '宠物' | '秘籍' | '历练' | '活动' | '门派' | '成就' | '任务' | '闯关' | '日志' | '设置';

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

function getAvatarStyle(name: string) {
  const styles: Record<string, any> = {
    '青年修士': { hairColor: '#4a5568', robeColor: '#2d3748' },
    '女仙子': { hairColor: '#ed8936', robeColor: '#e53e3e' },
    '老道士': { hairColor: '#a0aec0', robeColor: '#718096' },
    '魔修': { hairColor: '#9f1239', robeColor: '#881337' },
    '佛修': { hairColor: '#f59e0b', robeColor: '#d97706' },
    '剑仙': { hairColor: '#0ea5e9', robeColor: '#0284c7' },
    '丹师': { hairColor: '#84cc16', robeColor: '#65a30d' },
    '阵法师': { hairColor: '#8b5cf6', robeColor: '#7c3aed' }
  };
  return styles[name] || styles['青年修士'];
}

function Avatar({ state, onAvatarClick }: { state: GameState; onAvatarClick: () => void }) {
  const avatarStyle = getAvatarStyle(state.avatarStyle || '青年修士');
  
  return (
    <div onClick={onAvatarClick} style={{ cursor: 'pointer' }}>
      <svg width="60" height="60" viewBox="0 0 120 120" style={{ margin: '0 auto', display: 'block' }}>
        <circle cx="60" cy="60" r="55" fill="#2d3748" stroke="#4a5568" strokeWidth="2"/>
        <ellipse cx="60" cy="85" rx="25" ry="20" fill={avatarStyle.robeColor} stroke="#1a202c" strokeWidth="1"/>
        <circle cx="60" cy="45" r="15" fill="#fdbcb4" stroke="#8b7355" strokeWidth="1"/>
        <text x="60" y="50" textAnchor="middle" fill="white" fontSize="10">{state.playerName?.[0] || '修'}</text>
      </svg>
    </div>
  );
}

// 修仙日志组件
function CultivationLog({ state }: { state: GameState }) {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // 初始化日志
    const initialLogs = [
      `[${new Date().toLocaleTimeString()}] 开始了修真之路`,
      `[${new Date().toLocaleTimeString()}] 当前境界：${getRealmName(state.realmIndex)}`,
      `[${new Date().toLocaleTimeString()}] 修为：${formatWan(state.xiuwei)}`
    ];
    setLogs(initialLogs);

    // 模拟日志更新
    const interval = setInterval(() => {
      const randomEvents = [
        `感悟天地，修为有所精进`,
        `吐纳练气，心境更加清明`,
        `观摩古籍，领悟新的道理`,
        `打坐冥想，灵力缓缓增长`,
        `感悟大道，修为突破在即`
      ];
      
      const randomEvent = randomEvents[Math.floor(Math.random() * randomEvents.length)];
      const newLog = `[${new Date().toLocaleTimeString()}] ${randomEvent}`;
      
      setLogs(prev => [...prev.slice(-19), newLog]);
    }, 8000);

    return () => clearInterval(interval);
  }, [state]);

  const clearLogs = () => {
    setLogs([`[${new Date().toLocaleTimeString()}] 日志已清空`]);
  };

  return (
    <div className="panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
        <h3 style={{ margin: 0 }}>修仙日志</h3>
        <button 
          className="btn" 
          onClick={clearLogs}
          style={{ padding: '4px 12px', fontSize: '12px' }}
        >
          清空
        </button>
      </div>
      
      <div 
        style={{
          background: 'rgba(0,0,0,0.3)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px',
          padding: '15px',
          height: '400px',
          overflowY: 'auto',
          fontFamily: 'Consolas, monospace',
          fontSize: '13px',
          lineHeight: '1.5'
        }}
      >
        {logs.map((log, index) => (
          <div 
            key={index}
            style={{
              color: index === logs.length - 1 ? '#60a5fa' : 'rgba(248,250,252,0.8)',
              marginBottom: '8px',
              opacity: Math.max(0.3, 1 - (logs.length - index) * 0.05)
            }}
          >
            {log}
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '10px', fontSize: '12px', color: 'rgba(248,250,252,0.6)' }}>
        自动记录修真过程中的重要事件
      </div>
    </div>
  );
}

export function CompleteApp() {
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

  // 修炼标签页
  const CultivationTab = () => (
    <div className="panel progressPanel">
      <div className="progress-header">
        <div className="realm-info">
          <div className="realm-name">{getRealmName(state.realmIndex)}</div>
          <div className="level-info">第{getLevel(state.xiuwei)}层</div>
        </div>
        <div className="progress-text">
          <div>修为：{formatNumber(state.xiuwei)} / {formatNumber(nextRealm?.needXiuwei ?? Infinity)}</div>
          <div>修炼年：{formatWan(state.yearsCultivated)}</div>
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

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button 
          className="btn btnPrimary"
          onClick={() => dispatch({ type: 'BREAKTHROUGH' })}
          disabled={pct < 100}
        >
          突破境界
        </button>
        <button 
          className="btn"
          onClick={() => dispatch({ type: 'RETREAT' })}
        >
          静心修炼
        </button>
      </div>
    </div>
  );

  // 灵根标签页
  const SpiritualRootsTab = () => {
    const [spiritualRoots, setSpiritualRoots] = useState(generateSpiritualRoots());
    
    return (
      <div className="panel">
        <h3>灵根系统</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
          {spiritualRoots.map((root) => (
            <div 
              key={root.id}
              className={`item ${root.unlocked ? 'unlocked' : 'locked'}`}
              style={{
                background: root.rarity === 'legendary' ? 'linear-gradient(135deg, #fbbf24, #f59e0b)' :
                            root.rarity === 'epic' ? 'linear-gradient(135deg, #a855f7, #7c3aed)' :
                            root.rarity === 'rare' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' :
                            'var(--panel)',
                color: root.rarity === 'common' ? 'var(--text)' : 'white'
              }}
            >
              <div className="itemTitle">{root.name}</div>
              <div className="itemSub">{root.desc}</div>
              <div style={{ marginTop: '10px', fontSize: '12px' }}>
                <div>效率加成：×{(root.efficiencyBonus * 100).toFixed(0)}%</div>
                <div>突破加成：×{(root.breakthroughBonus * 100).toFixed(0)}%</div>
              </div>
              {!root.unlocked && (
                <button 
                  className="btn"
                  onClick={() => {
                    if (state.lingshi >= root.cost) {
                      dispatch({ type: 'CHANGE_SPIRITUAL_ROOT', rootId: root.id });
                      alert(`获得了${root.name}！`);
                    }
                  }}
                >
                  解锁 ({formatWan(root.cost)}灵石)
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 功法标签页
  const CultivationMethodsTab = () => {
    const [methods, setMethods] = useState(generateCultivationMethods());
    
    return (
      <div className="panel">
        <h3>功法系统</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
          {methods.map((method) => (
            <div 
              key={method.id}
              className={`item ${method.learned ? 'learned' : 'unlearned'}`}
              style={{
                background: method.rarity === 'legendary' ? 'linear-gradient(135deg, #fbbf24, #f59e0b)' :
                            method.rarity === 'epic' ? 'linear-gradient(135deg, #a855f7, #7c3aed)' :
                            method.rarity === 'rare' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' :
                            'var(--panel)',
                color: method.rarity === 'common' ? 'var(--text)' : 'white'
              }}
            >
              <div className="itemTitle">{method.name}</div>
              <div className="itemSub">{method.desc}</div>
              <div style={{ marginTop: '10px', fontSize: '12px' }}>
                <div>类型：{method.type}</div>
                <div>效率加成：×{(method.efficiencyBonus * 100).toFixed(0)}%</div>
              </div>
              {!method.learned && (
                <button 
                  className="btn"
                  onClick={() => {
                    if (state.lingshi >= method.cost) {
                      dispatch({ type: 'LEARN_CULTIVATION_METHOD', methodId: method.id });
                      alert(`学会了${method.name}！`);
                    }
                  }}
                >
                  学习 ({formatWan(method.cost)}灵石)
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 简化的其他标签页
  const SimpleTab = ({ title }: { title: string }) => (
    <div className="panel">
      <h3>{title}</h3>
      <p>此系统内容开发中...</p>
      <p>敬请期待更多精彩内容！</p>
    </div>
  );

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
        {tab === '修炼' && <CultivationTab />}
        {tab === '储物' && (
          <div className="panel">
            <h3>储物袋</h3>
            <div>灵石：{formatWan(state.lingshi)}</div>
            <div>声望：{formatWan(state.shengwang)}</div>
            <div>修为：{formatWan(state.xiuwei)}</div>
            <div>修炼年：{formatWan(state.yearsCultivated)}</div>
          </div>
        )}
        {tab === '灵根' && <SpiritualRootsTab />}
        {tab === '功法' && <CultivationMethodsTab />}
        {tab === '洞府' && <SimpleTab title="洞府系统" />}
        {tab === '仙缘' && <SimpleTab title="仙缘奇遇" />}
        {tab === '丹药' && <SimpleTab title="丹药系统" />}
        {tab === '装备' && <SimpleTab title="装备系统" />}
        {tab === '宠物' && <SimpleTab title="灵兽系统" />}
        {tab === '秘籍' && <SimpleTab title="秘籍系统" />}
        {tab === '历练' && <SimpleTab title="历练冒险" />}
        {tab === '活动' && <SimpleTab title="限时活动" />}
        {tab === '门派' && <SimpleTab title="门派系统" />}
        {tab === '成就' && <SimpleTab title="成就系统" />}
        {tab === '任务' && <SimpleTab title="任务系统" />}
        {tab === '闯关' && <SimpleTab title="闯关挑战" />}
        {tab === '日志' && <CultivationLog state={state} />}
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
                      alert('GM模式已激活！获得资源100万');
                      dispatch({ type: 'GM_ADD_RESOURCE', resource: 'lingshi', amount: 1000000 });
                      dispatch({ type: 'GM_ADD_RESOURCE', resource: 'xiuwei', amount: 1000000 });
                    } else {
                      alert('GM码错误！');
                    }
                  }}
                >
                  GM验证
                </button>
                <button 
                  className="btn"
                  onClick={() => {
                    if (confirm('确定要重置游戏吗？所有进度将丢失！')) {
                      dispatch({ type: 'RESET' });
                      alert('游戏已重置！');
                    }
                  }}
                >
                  重置游戏
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 底部标签栏 */}
      <div className="tabs">
        {(['修炼', '储物', '灵根', '功法', '洞府', '仙缘', '丹药', '装备', '宠物', '秘籍', '历练', '活动', '门派', '成就', '任务', '闯关', '日志', '设置'] as TabKey[]).map((t) => (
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