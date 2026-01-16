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
import { generateActivities } from './activities-data-expanded';
import { generateChallenges, type Challenge } from './challenges-data-expanded';
import { generateFairyRealms } from './fairy-realms-data';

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

function getRealmBadgeColor(realmIndex: number) {
  const colors = [
    '#10b981', // 炼气 - 绿色
    '#3b82f6', // 筑基 - 蓝色
    '#8b5cf6', // 金丹 - 紫色
    '#ec4899', // 元婴 - 粉色
    '#f59e0b', // 化神 - 橙色
    '#06b6d4', // 炼虚 - 青色
    '#84cc16', // 合体 - 黄绿色
    '#f97316', // 大乘 - 深橙色
    '#ef4444', // 渡劫 - 红色
    '#fbbf24'  // 真仙 - 金色
  ];
  return colors[realmIndex] || '#6b7280';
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
    <div 
      onClick={onAvatarClick} 
      style={{ 
        cursor: 'pointer',
        position: 'relative',
        display: 'inline-block'
      }}
      className="avatar-container"
    >
      {/* 头像外框光效 */}
      <div style={{
        position: 'absolute',
        width: '70px',
        height: '70px',
        top: '-5px',
        left: '-5px',
        border: '2px solid rgba(96,165,250,0.3)',
        borderRadius: '50%',
        animation: 'pulse 2s ease-in-out infinite',
        pointerEvents: 'none'
      }}/>
      
      {/* 头像主体 */}
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${avatarStyle.hairColor} 0%, ${avatarStyle.robeColor} 100%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* 道号文字 */}
        <span style={{
          color: 'white',
          fontSize: '18px',
          fontWeight: 'bold',
          textShadow: '0 2px 4px rgba(0,0,0,0.5)',
          zIndex: 2
        }}>
          {state.playerName?.[0] || '修'}
        </span>
        
        {/* 背景装饰 */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%)',
          zIndex: 1
        }}/>
      </div>
      
      {/* 境角标识 */}
      <div style={{
        position: 'absolute',
        bottom: '-8px',
        right: '-8px',
        background: 'var(--gold)',
        color: '#000',
        borderRadius: '50%',
        width: '20px',
        height: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '10px',
        fontWeight: 'bold',
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        zIndex: 3
      }}>
        {Math.floor(state.xiuwei / 1000) + 1}
      </div>
      
      {/* 悬停提示 */}
      <div style={{
        position: 'absolute',
        top: '-40px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0,0,0,0.9)',
        color: 'white',
        padding: '8px 12px',
        borderRadius: '8px',
        fontSize: '12px',
        whiteSpace: 'nowrap',
        opacity: 0,
        pointerEvents: 'none',
        transition: 'opacity 0.3s ease',
        zIndex: 10
      }} className="avatar-tooltip">
        {state.playerName || '某位道友'}
        <br/>
        <span style={{ color: '#60a5fa' }}>{getRealmName(state.realmIndex)}</span>
      </div>
      
      <style jsx>{`
        .avatar-container:hover .avatar-tooltip {
          opacity: 1;
        }
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  );
}

// 修仙日志内容组件
function CultivationLogContent({ state }: { state: GameState }) {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const initialLogs = [
      `[${new Date().toLocaleTimeString()}] 开始了修真之路`,
      `[${new Date().toLocaleTimeString()}] 当前境界：${getRealmName(state.realmIndex)}`,
      `[${new Date().toLocaleTimeString()}] 修为：${formatWan(state.xiuwei)}`
    ];
    setLogs(initialLogs);

    const interval = setInterval(() => {
      const randomEvents = [
        `感悟天地，修为精进 ${formatWan(Math.floor(state.derived.gainPerTick))}`,
        `吐纳练气，心境更加清明 (+${formatWan(Math.floor(state.derived.gainPerTick))}修为)`,
        `打坐冥想，灵力缓缓增长 (+${formatWan(Math.floor(state.derived.gainPerTick))}修为)`,
        `感悟大道，修为突破在近 (+${formatWan(Math.floor(state.derived.gainPerTick))}修为)`,
        `灵气环绕，修为日渐精深 (+${formatWan(Math.floor(state.derived.gainPerTick))}修为)`,
        `心境平和，道心稳固 (+${formatWan(Math.floor(state.derived.gainPerTick))}修为)`
      ];
      
      const randomEvent = randomEvents[Math.floor(Math.random() * randomEvents.length)];
      const newLog = `[${new Date().toLocaleTimeString()}] ${randomEvent}`;
      
      setLogs(prev => [...prev.slice(-19), newLog]);
    }, 5000); // 改为5秒

    const handleClearLog = () => {
      setLogs([`[${new Date().toLocaleTimeString()}] 日志已清空`]);
    };

    window.addEventListener('clearCultivationLog', handleClearLog);

    return () => {
      clearInterval(interval);
      window.removeEventListener('clearCultivationLog', handleClearLog);
    };
  }, [state, state.derived.gainPerTick]);

  return (
    <>
      {logs.map((log, index) => (
        <div 
          key={index}
          style={{
            color: index === logs.length - 1 ? '#60a5fa' : 'rgba(248,250,252,0.8)',
            marginBottom: '6px',
            opacity: Math.max(0.4, 1 - (logs.length - index) * 0.05)
          }}
        >
          {log}
        </div>
      ))}
      {logs.length === 0 && (
        <div style={{ color: 'rgba(248,250,252,0.5)' }}>
          等待修炼事件...
        </div>
      )}
    </>
  );
}

// 修仙日志组件
function CultivationLog({ state }: { state: GameState }) {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const initialLogs = [
      `[${new Date().toLocaleTimeString()}] 开始了修真之路`,
      `[${new Date().toLocaleTimeString()}] 当前境界：${getRealmName(state.realmIndex)}`,
      `[${new Date().toLocaleTimeString()}] 修为：${formatWan(state.xiuwei)}`
    ];
    setLogs(initialLogs);

    const interval = setInterval(() => {
      const randomEvents = [
        `感悟天地，修为有所精进`,
        `吐纳练气，心境更加清明`,
        `观摩古籍，领悟新的道理`,
        `打坐冥想，灵力缓缓增长`,
        `感悟大道，修为突破在近`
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

// 修炼标签页
function CultivationTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  // 添加安全检查
  if (!state || !state.realms || state.realms.length === 0) {
    return <div className="panel">游戏数据加载中...</div>;
  }
  
  const realmIndex = Math.min(state.realmIndex, Math.max(0, state.realms.length - 2));
  const realm = state.realms[realmIndex];
  const nextRealm = state.realms[realmIndex + 1] || { needXiuwei: Infinity };
  const pct = Math.min(100, Math.max(0, ((state.xiuwei - realm.needXiuwei) / (nextRealm.needXiuwei - realm.needXiuwei)) * 100));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
      {/* 上部分：修炼进度 */}
      <div className="panel progressPanel">
        <div className="progress-header">
          <div className="realm-info">
            <div className="realm-name">{getRealmName(state.realmIndex)}</div>
            <div className="level-info">第{Math.floor(state.xiuwei / 1000) + 1}层</div>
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

      {/* 中间部分：打坐人物图片 */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: '300px',
        background: 'rgba(0,0,0,0.2)',
        borderRadius: '16px',
        border: '1px solid rgba(255,255,255,0.1)',
        position: 'relative'
      }}>
        {/* 背景装饰 */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at center, rgba(96,165,250,0.1) 0%, transparent 70%)',
          borderRadius: '16px'
        }}/>
        
        {/* 打坐人物 */}
        <img 
          src="/meditating.svg" 
          alt="打坐修仙"
          style={{
            width: '200px',
            height: '200px',
            filter: 'drop-shadow(0 0 20px rgba(96,165,250,0.5))',
            animation: 'float 3s ease-in-out infinite',
            zIndex: 1
          }}
        />
        
        {/* 修仙特效 */}
        <div style={{
          position: 'absolute',
          width: '250px',
          height: '250px',
          border: '2px solid rgba(96,165,250,0.3)',
          borderRadius: '50%',
          animation: 'pulse 2s ease-in-out infinite',
          zIndex: 0
        }}/>
        
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes pulse {
            0%, 100% { 
              transform: scale(1);
              opacity: 0.3;
            }
            50% { 
              transform: scale(1.1);
              opacity: 0.6;
            }
          }
        `}</style>
      </div>

      {/* 下部分：修仙日志 */}
      <div className="panel" style={{ maxHeight: '250px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
          <h4 style={{ margin: 0, fontSize: '16px' }}>修仙日志</h4>
          <button 
            className="btn" 
            onClick={() => {
              const event = new CustomEvent('clearCultivationLog');
              window.dispatchEvent(event);
            }}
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
            height: '180px',
            overflowY: 'auto',
            fontFamily: 'Consolas, monospace',
            fontSize: '12px',
            lineHeight: '1.4'
          }}
        >
          <CultivationLogContent state={state} />
        </div>
      </div>
    </div>
  );
}

// 灵根标签页
function SpiritualRoots({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  return (
    <div className="panel">
      <h3>灵根系统</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
        {state.spiritualRoots.map((root) => (
          <div 
            key={root.id}
            className={`item ${root.unlocked ? 'unlocked' : 'locked'} ${state.currentSpiritualRoot === root.id ? 'selected' : ''}`}
            style={{
              background: root.rarity === 'legendary' ? 'linear-gradient(135deg, #fbbf24, #f59e0b)' :
                          root.rarity === 'epic' ? 'linear-gradient(135deg, #a855f7, #7c3aed)' :
                          root.rarity === 'rare' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' :
                          'var(--panel)',
              color: root.rarity === 'common' ? 'var(--text)' : 'white',
              border: state.currentSpiritualRoot === root.id ? '2px solid var(--gold)' : '1px solid var(--border)'
            }}
          >
            <div className="itemTitle">{root.name} {state.currentSpiritualRoot === root.id && '✓'}</div>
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
                    alert(`解锁了${root.name}！`);
                  } else {
                    alert(`灵石不足！需要 ${formatWan(root.cost)} 灵石`);
                  }
                }}
              >
                解锁 ({formatWan(root.cost)}灵石)
              </button>
            )}
            {root.unlocked && state.currentSpiritualRoot !== root.id && (
              <button 
                className="btn btnPrimary"
                onClick={() => {
                  dispatch({ type: 'CHANGE_SPIRITUAL_ROOT', rootId: root.id });
                  alert(`切换到${root.name}！`);
                }}
              >
                使用
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// 功法标签页
function CultivationMethods({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  return (
    <div className="panel">
      <h3>功法系统</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
        {state.cultivationMethods.map((method) => (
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
            <div className="itemTitle">{method.name} {method.learned && '✓'}</div>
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
                  } else {
                    alert(`灵石不足！需要 ${formatWan(method.cost)} 灵石`);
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
}

// 储物标签页
function InventoryTab({ state }: { state: GameState }) {
  // 物品分类和合并
  const categorizedItems = {
    丹药: state.inventory.filter(item => item.id.startsWith('pill') || item.name.includes('丹')),
    装备: state.inventory.filter(item => item.id.startsWith('equip') || item.name.includes('剑') || item.name.includes('甲') || item.name.includes('袍')),
    材料: state.inventory.filter(item => item.id.startsWith('herb') || item.id.startsWith('ore') || item.name.includes('草') || item.name.includes('石')),
    符箓: state.inventory.filter(item => item.id.startsWith('talisman') || item.name.includes('符')),
    其他: state.inventory.filter(item => 
      !item.id.startsWith('pill') && !item.id.startsWith('equip') && 
      !item.id.startsWith('herb') && !item.id.startsWith('ore') &&
      !item.id.startsWith('talisman') && !item.name.includes('丹') &&
      !item.name.includes('剑') && !item.name.includes('甲') && !item.name.includes('袍') &&
      !item.name.includes('草') && !item.name.includes('石') && !item.name.includes('符')
    )
  };

  // 合并相同物品
  const mergeItems = (items: any[]) => {
    const merged: Record<string, any> = {};
    items.forEach(item => {
      const key = `${item.name}_${item.desc || ''}`;
      if (merged[key]) {
        merged[key].count += item.count;
      } else {
        merged[key] = { ...item };
      }
    });
    return Object.values(merged);
  };

  const formatPercent = (value: number) => `${(value * 100).toFixed(1)}%`;

  return (
    <div className="panel">
      <h3>储物空间</h3>
      
      {/* 基础信息面板 - 优化紧凑布局 */}
      <div style={{ marginBottom: '20px', background: 'var(--panel2)', padding: '15px', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 15px 0', color: 'var(--gold)' }}>基础信息</h4>
        
        {/* 修炼相关属性行 */}
        <div style={{ marginBottom: '15px' }}>
          <div style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '8px', fontWeight: 'bold' }}>修炼相关</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '6px', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#fbbf24', marginBottom: '3px' }}>境界</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#fbbf24' }}>{getRealmName(state.realmIndex)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '6px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#8b5cf6', marginBottom: '3px' }}>等级</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#8b5cf6' }}>{Math.floor(state.xiuwei / 1000) + 1}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '6px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#10b981', marginBottom: '3px' }}>修为</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#10b981' }}>{formatNumber(state.xiuwei)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '6px', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#f59e0b', marginBottom: '3px' }}>修炼年</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#f59e0b' }}>{formatWan(state.yearsCultivated)}</div>
            </div>
          </div>
        </div>

        {/* 资源相关属性行 */}
        <div style={{ marginBottom: '15px' }}>
          <div style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '8px', fontWeight: 'bold' }}>资源相关</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '6px', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#3b82f6', marginBottom: '3px' }}>灵石</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#3b82f6' }}>{formatWan(state.lingshi)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '6px', border: '1px solid rgba(236, 72, 153, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#ec4899', marginBottom: '3px' }}>声望</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#ec4899' }}>{formatWan(state.shengwang)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '6px', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#22c55e', marginBottom: '3px' }}>物品种类</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#22c55e' }}>{state.inventory.length}</div>
            </div>
          </div>
        </div>

        {/* 修炼相关统计属性行 */}
        <div>
          <div style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '8px', fontWeight: 'bold' }}>修炼统计</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(168, 85, 247, 0.1)', borderRadius: '6px', border: '1px solid rgba(168, 85, 247, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#a855f7', marginBottom: '3px' }}>当前灵根</div>
              <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#a855f7' }}>{state.spiritualRoots.find(r => r.id === state.currentSpiritualRoot)?.name || '未知'}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(251, 146, 60, 0.1)', borderRadius: '6px', border: '1px solid rgba(251, 146, 60, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#fb923c', marginBottom: '3px' }}>功法数量</div>
              <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#fb923c' }}>{state.cultivationMethods.filter(m => m.learned).length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 战斗属性面板 - 优化紧凑布局 */}
      <div style={{ marginBottom: '20px', background: 'var(--panel2)', padding: '15px', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 15px 0', color: 'var(--accent)' }}>战斗属性</h4>
        
        {/* 主属性行 */}
        <div style={{ marginBottom: '15px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(248, 113, 113, 0.1)', borderRadius: '6px', border: '1px solid rgba(248, 113, 113, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#f87171', marginBottom: '3px' }}>攻击力</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#f87171' }}>{formatNumber(state.finalStats?.attack || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(96, 165, 250, 0.1)', borderRadius: '6px', border: '1px solid rgba(96, 165, 250, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#60a5fa', marginBottom: '3px' }}>防御力</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#60a5fa' }}>{formatNumber(state.finalStats?.defense || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(52, 211, 153, 0.1)', borderRadius: '6px', border: '1px solid rgba(52, 211, 153, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#34d399', marginBottom: '3px' }}>生命值</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#34d399' }}>{formatNumber(state.finalStats?.health || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '6px', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
              <div style={{ fontSize: '12px', color: '#fbbf24', marginBottom: '3px' }}>攻击速度</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#fbbf24' }}>{(state.finalStats?.speed || 1).toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* 暴击与吸血属性行 */}
        <div style={{ marginBottom: '15px' }}>
          <div style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '8px', fontWeight: 'bold' }}>暴击与吸血</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
            <div style={{ textAlign: 'center', padding: '6px', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '4px', fontSize: '12px' }}>
              <div style={{ color: '#ec4899', fontSize: '11px' }}>暴击率</div>
              <div style={{ color: '#ec4899', fontWeight: 'bold' }}>{formatPercent(state.finalStats?.crit || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '6px', background: 'rgba(249, 115, 22, 0.1)', borderRadius: '4px', fontSize: '12px' }}>
              <div style={{ color: '#f97316', fontSize: '11px' }}>暴击伤害</div>
              <div style={{ color: '#f97316', fontWeight: 'bold' }}>{(state.finalStats?.critDamage || 2).toFixed(1)}x</div>
            </div>
            <div style={{ textAlign: 'center', padding: '6px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '4px', fontSize: '12px' }}>
              <div style={{ color: '#8b5cf6', fontSize: '11px' }}>吸血率</div>
              <div style={{ color: '#8b5cf6', fontWeight: 'bold' }}>{formatPercent(state.finalStats?.lifesteal || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '6px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '4px', fontSize: '12px' }}>
              <div style={{ color: '#f59e0b', fontSize: '11px' }}>反吸血</div>
              <div style={{ color: '#f59e0b', fontWeight: 'bold' }}>{formatPercent(state.finalStats?.antiLifesteal || 0)}</div>
            </div>
          </div>
        </div>

        {/* 连击与反制属性行 */}
        <div style={{ marginBottom: '15px' }}>
          <div style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '8px', fontWeight: 'bold' }}>连击与反制</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
            <div style={{ textAlign: 'center', padding: '6px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '4px', fontSize: '12px' }}>
              <div style={{ color: '#3b82f6', fontSize: '11px' }}>连击率</div>
              <div style={{ color: '#3b82f6', fontWeight: 'bold' }}>{formatPercent(state.finalStats?.combo || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '6px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '4px', fontSize: '12px' }}>
              <div style={{ color: '#ef4444', fontSize: '11px' }}>反连击</div>
              <div style={{ color: '#ef4444', fontWeight: 'bold' }}>{formatPercent(state.finalStats?.antiCombo || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '6px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '4px', fontSize: '12px' }}>
              <div style={{ color: '#10b981', fontSize: '11px' }}>反暴击</div>
              <div style={{ color: '#10b981', fontWeight: 'bold' }}>{formatPercent(state.finalStats?.antiCrit || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '6px', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '4px', fontSize: '12px' }}>
              <div style={{ color: '#06b6d4', fontSize: '11px' }}>最大生命</div>
              <div style={{ color: '#06b6d4', fontWeight: 'bold' }}>{formatNumber(state.finalStats?.maxHealth || 0)}</div>
            </div>
          </div>
        </div>

        {/* 命中与闪避属性行 */}
        <div>
          <div style={{ fontSize: '13px', color: 'var(--text)', marginBottom: '8px', fontWeight: 'bold' }}>命中与闪避</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(167, 139, 250, 0.1)', borderRadius: '4px', fontSize: '13px' }}>
              <div style={{ color: '#a78bfa', fontSize: '12px' }}>闪避率</div>
              <div style={{ color: '#a78bfa', fontWeight: 'bold', fontSize: '15px' }}>{formatPercent(state.finalStats?.dodge || 0)}</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '4px', fontSize: '13px' }}>
              <div style={{ color: '#06b6d4', fontSize: '12px' }}>命中率</div>
              <div style={{ color: '#06b6d4', fontWeight: 'bold', fontSize: '15px' }}>{formatPercent(state.finalStats?.accuracy || 0)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 物品分类展示 */}
      <div style={{ background: 'var(--panel2)', padding: '15px', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 15px 0', color: 'var(--accent)' }}>物品背包</h4>
        {Object.entries(categorizedItems).map(([category, items]) => {
          const mergedItems = mergeItems(items);
          if (mergedItems.length === 0) return null;
          
          return (
            <div key={category} style={{ marginBottom: '20px' }}>
              <h5 style={{ margin: '0 0 10px 0', color: 'var(--text)', borderBottom: '1px solid var(--border)', paddingBottom: '5px' }}>
                {category} ({mergedItems.length})
              </h5>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
                {mergedItems.map((item, index) => (
                  <div key={`${item.name}_${index}`} className="item" style={{ 
                    background: category === '丹药' ? 'linear-gradient(135deg, #10b981, #059669)' :
                               category === '装备' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' :
                               category === '材料' ? 'linear-gradient(135deg, #f59e0b, #d97706)' :
                               'var(--panel)',
                    color: 'white',
                    padding: '10px',
                    fontSize: '12px'
                  }}>
                    <div className="itemTitle" style={{ fontSize: '13px', fontWeight: 'bold' }}>
                      {item.name}
                    </div>
                    <div className="itemSub" style={{ fontSize: '11px', opacity: 0.9 }}>
                      {item.desc}
                    </div>
                    <div style={{ marginTop: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                      ×{item.count}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        
        {Object.values(categorizedItems).every(items => items.length === 0) && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
            背包空空如也，快去探索获取物品吧！
          </div>
        )}
      </div>
    </div>
  );
}

// 洞府标签页
function CaveDwellingTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  return (
    <div className="panel">
      <h3>洞府系统</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '15px' }}>
        {state.caveDwellings.map((dwelling) => (
          <div key={dwelling.id} className="item" style={{
            background: dwelling.built ? 'linear-gradient(135deg, #10b981, #059669)' :
                       dwelling.unlocked ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'var(--panel)',
            color: 'white',
            position: 'relative'
          }}>
            <div className="itemTitle">{dwelling.name}</div>
            <div className="itemSub">{dwelling.desc}</div>
            
            <div style={{ marginTop: '10px', fontSize: '12px', opacity: 0.9 }}>
              <div>修炼加成：+{(dwelling.efficiencyBonus * 100).toFixed(0)}%</div>
              <div>突破加成：+{(dwelling.breakthroughBonus * 100).toFixed(0)}%</div>
              <div> cultivationBonus：+{(dwelling.cultivationBonus * 100).toFixed(0)}%</div>
              <div>等级：{dwelling.currentLevel}/{dwelling.maxLevel}</div>
            </div>

            {!dwelling.built && dwelling.unlocked && (
              <button 
                className="btn"
                onClick={() => {
                  const buildCost = dwelling.buildCost;
                  let canBuild = true;
                  let costMessage = `建造需要：${buildCost.lingshi}灵石`;
                  
                  if (buildCost.wood) costMessage += `、${buildCost.wood}木材`;
                  if (buildCost.stone) costMessage += `、${buildCost.stone}石料`;
                  if (buildCost.spiritStone) costMessage += `、${buildCost.spiritStone}灵石`;
                  if (buildCost.flame) costMessage += `、${buildCost.flame}火焰`;
                  if (buildCost.metal) costMessage += `、${buildCost.metal}金属`;
                  if (buildCost.jade) costMessage += `、${buildCost.jade}玉石`;
                  
                  if (state.lingshi >= (buildCost.lingshi || 0)) {
                    alert(`开始建造${dwelling.name}！\n${costMessage}`);
                    // 实际建造逻辑在后续版本实现
                  } else {
                    alert(`灵石不足！需要${buildCost.lingshi}灵石`);
                  }
                }}
                style={{ marginTop: '10px' }}
              >
                {dwelling.unlocked ? '建造' : '解锁'}
              </button>
            )}

            {dwelling.built && dwelling.currentLevel < dwelling.maxLevel && (
              <button 
                className="btn btnPrimary"
                onClick={() => {
                  const upgradeCost = dwelling.upgradeCost;
                  let costMessage = `升级需要：${upgradeCost.lingshi}灵石`;
                  
                  if (upgradeCost.wood) costMessage += `、${upgradeCost.wood}木材`;
                  if (upgradeCost.stone) costMessage += `、${upgradeCost.stone}石料`;
                  if (upgradeCost.spiritStone) costMessage += `、${upgradeCost.spiritStone}灵石`;
                  if (upgradeCost.flame) costMessage += `、${upgradeCost.flame}火焰`;
                  if (upgradeCost.metal) costMessage += `、${upgradeCost.metal}金属`;
                  if (upgradeCost.jade) costMessage += `、${upgradeCost.jade}玉石`;
                  
                  if (state.lingshi >= (upgradeCost.lingshi || 0)) {
                    alert(`开始升级${dwelling.name}！\n${costMessage}`);
                    // 实际升级逻辑在后续版本实现
                  } else {
                    alert(`灵石不足！需要${upgradeCost.lingshi}灵石`);
                  }
                }}
                style={{ marginTop: '10px' }}
              >
                升级 ({dwelling.currentLevel + 1}级)
              </button>
            )}

            {dwelling.built && (
              <div style={{ 
                position: 'absolute', 
                top: '5px', 
                right: '5px', 
                background: 'var(--gold)', 
                color: 'black', 
                padding: '2px 6px', 
                borderRadius: '4px', 
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                已建造
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '20px', textAlign: 'center', color: 'var(--muted)' }}>
        <p>💡 提示：洞府可以提供永久的修炼加成</p>
        <p>• 建造洞府需要消耗灵石和材料</p>
        <p>• 升级洞府可以提升加成效果</p>
        <p>• 某些高级洞府需要先解锁才能建造</p>
      </div>
    </div>
  );
}

// 仙缘标签页
function FairyRealmsTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const handleFairyRealm = (realm: any) => {
    if (state.yearsCultivated < realm.cost.yearsCultivated) {
      alert(`修炼年不足！需要 ${realm.cost.yearsCultivated} 年`);
      return;
    }
    
    if (state.lingshi < realm.cost.lingshi) {
      alert(`灵石不足！需要 ${realm.cost.lingshi} 灵石`);
      return;
    }
    
    // 消耗资源
    dispatch({ type: 'EXPLORE_FAIRY_REALM', fairyRealmId: realm.id });
    
    // 根据事件类型显示不同结果
    const eventTypeMessages = {
      wisdom: '获得前辈心得，修为精进！',
      treasure: '发现宝物，收获颇丰！',
      beast: '与灵兽建立友谊，获得忠诚伙伴！',
      pill: '获得丹方，炼丹术提升！',
      duel: '切磋获胜，名声大振！',
      cultivation: '灵泉加持，修炼速度提升！',
      material: '采集到珍贵材料！',
      inheritance: '获得传承，道心大进！',
      ruins: '探索废墟，有所发现！',
      fruit: '灵果入口，修为大增！',
      talisman: '获得上古符箓，威力强大！',
      trial: '心魔考验成功，意志坚定！',
      guidance: '仙人指路，茅塞顿开！',
      secret_realm: '进入秘境，奇遇连连！',
      auction: '拍卖竞标成功，获得宝物！',
      alchemy_accident: '炼丹意外，但经验宝贵！',
      insight: '功法感悟，境界松动！',
      demon_attack: '击退妖魔，获得战利品！',
      guild_quest: '完成任务，商会奖励丰厚！',
      ancient_inheritance: '获得古传承，机缘无限！',
      vein_depletion: '灵脉虽竭，但发现新机缘！',
      friendship: '结交益友，互相学习！',
      tribulation: '渡劫成功，境界突破！',
      refining: '法器炼成，威力非凡！',
      omen: '天降祥瑞，福运大增！',
      realm_closing: '最后关头，获得最大收益！',
      master_summon: '师父教导，功力大进！',
      heavenly_tribulation: '渡过天劫，脱胎换骨！',
      ancient_realm: '上古机缘，收获巨大！',
      evil_ambush: '智退邪修，名震一方！',
      beast_guard: '击败神兽，获得守护宝物！',
      dao_competition: '大道争锋，获得认可！',
      treasure_birth: '绝世法宝出世，机缘天降！',
      demon_invasion: '保卫正道，声威大震！',
      reincarnation: '窥见轮回，明悟前尘！',
      dragon_vein: '龙脉认可，体质蜕变！',
      immortal_trial: '通过试炼，仙缘降临！',
      heaven_incarnation: '天道亲传，无上妙法！',
      primordial: '见证鸿蒙，获得先天宝物！',
      time_turbulence: '时空乱流，意外收获！',
      chaos_enlightenment: '感悟混沌，道心升华！',
      realm_gathering: '万界论道，名声远播！',
      three_thousand_dao: '大道三千，道心蜕变！',
      dragon_inheritance: '祖龙传承，血脉觉醒！',
      creation_jade: '获得玉碟，造化之力！',
      supreme_power: '领悟神通，超脱凡俗！',
      dao_merger: '合道成功，踏入圣境！'
    };
    
    const message = eventTypeMessages[realm.eventType] || '奇遇发生，有所收获！';
    alert(`${realm.name}\n${message}\n\n奖励：${realm.rewards.lingshi}灵石, ${realm.rewards.shengwang}声望`);
  };

  return (
    <div className="panel">
      <h3>仙缘奇遇</h3>
      
      <div style={{ marginBottom: '20px', background: 'var(--panel2)', padding: '15px', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 10px 0', color: 'var(--gold)' }}>仙缘说明</h4>
        <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text)' }}>
          仙缘奇遇是修仙路上的重要机缘，不同类型的仙缘会带来不同的奖励：
        </p>
        <ul style={{ paddingLeft: '20px', color: 'var(--text)' }}>
          <li><span style={{ color: '#10b981' }}>🧙 智慧传承</span> - 获得修炼心得和功法感悟</li>
          <li><span style={{ color: '#f59e0b' }}>💎 宝物发现</span> - 发现灵石矿藏和宝物</li>
          <li><span style={{ color: '#8b5cf6' }}>🐾 灵兽奇遇</span> - 遇到各种灵兽，可收为伙伴</li>
          <li><span style={{ color: '#ec4899' }}>⚔ 试炼考验</span> - 遭遇各种考验，通过后有所收获</li>
        </ul>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '15px' }}>
        {state.dungeons.map((realm) => (
          <div key={realm.id} className="item" style={{
            background: realm.difficulty === 'easy' ? 'linear-gradient(135deg, #10b981, #059669)' :
                       realm.difficulty === 'normal' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' :
                       realm.difficulty === 'hard' ? 'linear-gradient(135deg, #a855f7, #7c3aed)' :
                       'linear-gradient(135deg, #fbbf24, #f59e0b)',
            color: 'white',
            opacity: realm.unlocked ? 1 : 0.6,
            position: 'relative'
          }}>
            {/* 难度标识 */}
            <div style={{
              position: 'absolute',
              top: '5px',
              right: '5px',
              background: realm.difficulty === 'easy' ? '#10b981' :
                         realm.difficulty === 'normal' ? '#3b82f6' :
                         realm.difficulty === 'hard' ? '#a855f7' : '#fbbf24',
              color: 'white',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: 'bold'
            }}>
              {realm.difficulty === 'easy' ? '简单' :
               realm.difficulty === 'normal' ? '普通' :
               realm.difficulty === 'hard' ? '困难' : '传说'}
            </div>
            
            <div className="itemTitle">{realm.name}</div>
            <div className="itemSub">{realm.desc}</div>
            
            <div style={{ marginTop: '10px', fontSize: '12px' }}>
              <div>💰 需要：{realm.cost.lingshi}灵石</div>
              <div>⏰ 消耗：{realm.cost.yearsCultivated}年</div>
              <div>🎁 奖励：{realm.rewards.lingshi}灵石 + {realm.rewards.shengwang}声望</div>
              <div>📈 效率：×{realm.rewards.expRate.toFixed(1)}</div>
              {realm.clearCount > 0 && <div>🏆 已通关：{realm.clearCount}次</div>}
            </div>

            {!realm.unlocked && (
              <div style={{ 
                position: 'absolute', 
                top: '50%', 
                left: '50%', 
                transform: 'translate(-50%, -50%)',
                background: 'rgba(0,0,0,0.8)',
                color: 'white',
                padding: '10px',
                borderRadius: '8px',
                fontSize: '12px',
                textAlign: 'center'
              }}>
                🔒 未解锁
              </div>
            )}

            {realm.unlocked && (
              <button 
                className="btn"
                onClick={() => handleFairyRealm(realm)}
                style={{ marginTop: '10px', width: '100%' }}
              >
                探索仙缘
              </button>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px', textAlign: 'center', color: 'var(--muted)' }}>
        <p>💡 提示：仙缘奇遇是随机的珍贵机缘</p>
        <p>• 简单仙缘消耗较少，适合频繁探索</p>
        <p>• 传说仙缘需要机缘解锁，但奖励极其丰厚</p>
        <p>• 某些高级仙缘会重复出现，可以多次获得奖励</p>
      </div>
    </div>
  );
}

// 宠物系统组件
function PetsTab({ state, dispatch }: { state: GameState; dispatch: Dispatch }) {
  const pets = generatePets();
  const [filter, setFilter] = useState<'全部' | '已激活' | '未激活'>('全部');
  const [sortBy, setSortBy] = useState<'等级' | '品质' | '名称'>('品质');

  const filteredPets = pets.filter(pet => {
    if (filter === '已激活') return pet.active;
    if (filter === '未激活') return !pet.active;
    return true;
  });

  const sortedPets = [...filteredPets].sort((a, b) => {
    if (sortBy === '等级') return b.level - a.level;
    if (sortBy === '品质') {
      const getQuality = (id: string) => {
        if (id.includes('common')) return 1;
        if (id.includes('rare')) return 2;
        if (id.includes('epic')) return 3;
        if (id.includes('legendary')) return 4;
        return 0;
      };
      return getQuality(b.id) - getQuality(a.id);
    }
    return a.name.localeCompare(b.name);
  });

  const getQualityColor = (petId: string) => {
    if (petId.includes('common')) return '#888888';
    if (petId.includes('rare')) return '#0066cc';
    if (petId.includes('epic')) return '#9933cc';
    if (petId.includes('legendary')) return '#ff6600';
    return '#ffffff';
  };

  const getQualityName = (petId: string) => {
    if (petId.includes('common')) return '凡品';
    if (petId.includes('rare')) return '稀有';
    if (petId.includes('epic')) return '史诗';
    if (petId.includes('legendary')) return '传说';
    return '普通';
  };

  const togglePetActive = (petId: string) => {
    const pet = pets.find(p => p.id === petId);
    if (pet && state.spiritualStones >= 1000) {
      dispatch({ type: 'CHANGE_SPIRITUAL_STONES', amount: -1000 });
      console.log(`切换宠物 ${pet.name} 的激活状态`);
    }
  };

  const evolvePet = (petId: string) => {
    const pet = pets.find(p => p.id === petId);
    if (pet && state.spiritualStones >= 10000) {
      dispatch({ type: 'CHANGE_SPIRITUAL_STONES', amount: -10000 });
      console.log(`进化宠物 ${pet.name}`);
    }
  };

  const feedPet = (petId: string) => {
    const pet = pets.find(p => p.id === petId);
    if (pet && state.spiritualStones >= 100) {
      dispatch({ type: 'CHANGE_SPIRITUAL_STONES', amount: -100 });
      console.log(`喂养宠物 ${pet.name}`);
    }
  };

  return (
    <div className="pets-container">
      <div className="pets-header">
        <h2>灵兽系统</h2>
        <p>收集并培养各种灵兽，它们将成为你修真路上的得力助手</p>
      </div>

      <div className="pets-controls">
        <div className="filter-group">
          <label>筛选：</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value as any)}>
            <option value="全部">全部</option>
            <option value="已激活">已激活</option>
            <option value="未激活">未激活</option>
          </select>
        </div>
        <div className="sort-group">
          <label>排序：</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
            <option value="品质">品质</option>
            <option value="等级">等级</option>
            <option value="名称">名称</option>
          </select>
        </div>
      </div>

      <div className="pets-stats">
        <div className="stat-item">
          <span>总宠物数：</span>
          <span>{pets.length}</span>
        </div>
        <div className="stat-item">
          <span>已激活：</span>
          <span>{pets.filter(p => p.active).length}</span>
        </div>
        <div className="stat-item">
          <span>灵石：</span>
          <span>{state.spiritualStones}</span>
        </div>
      </div>

      <div className="pets-grid">
        {sortedPets.map(pet => (
          <div key={pet.id} className={`pet-card ${pet.active ? 'active' : ''}`}>
            <div className="pet-header" style={{ borderColor: getQualityColor(pet.id) }}>
              <h3 className="pet-name">{pet.name}</h3>
              <span className="pet-quality" style={{ color: getQualityColor(pet.id) }}>
                {getQualityName(pet.id)}
              </span>
            </div>
            <div className="pet-info">
              <p className="pet-species">物种：{pet.species}</p>
              <p className="pet-desc">{pet.desc}</p>
              <div className="pet-stats">
                <span>等级：{pet.level}</span>
                <span>经验：{pet.exp}</span>
                <span>进化：{pet.evolution}</span>
              </div>
              <div className="pet-skills">
                <strong>技能：</strong>
                {pet.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
              <div className="pet-bonus">
                <p>效率加成：+{(pet.bonus.efficiencyBonus * 100).toFixed(1)}%</p>
                <p>冒险加成：+{(pet.bonus.adventureBonus * 100).toFixed(1)}%</p>
              </div>
            </div>
            <div className="pet-actions">
              {pet.active ? (
                <button 
                  className="btn btnSecondary"
                  onClick={() => togglePetActive(pet.id)}
                  title="停用宠物"
                >
                  停用
                </button>
              ) : (
                <button 
                  className="btn btnPrimary"
                  onClick={() => togglePetActive(pet.id)}
                  title="激活宠物需要1000灵石"
                >
                  激活 (1000灵石)
                </button>
              )}
              <button 
                className="btn btnSecondary"
                onClick={() => feedPet(pet.id)}
                title="喂养宠物需要100灵石"
              >
                喂养 (100灵石)
              </button>
              <button 
                className="btn btnSecondary"
                onClick={() => evolvePet(pet.id)}
                title="进化宠物需要10000灵石"
                disabled={pet.evolution >= 5}
              >
                进化 (10000灵石)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 闯关挑战组件
function ChallengesTab({ state, dispatch }: { state: GameState; dispatch: Dispatch }) {
  const challenges = generateChallenges();
  const [currentLevel, setCurrentLevel] = useState(state.currentChallenge || 1);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return '#22c55e'; // 绿色 - 简单
    if (difficulty <= 5) return '#eab308'; // 黄色 - 普通
    if (difficulty <= 8) return '#f97316'; // 橙色 - 困难
    return '#ef4444'; // 红色 - 极难
  };

  const getDifficultyName = (difficulty: number) => {
    if (difficulty <= 2) return '简单';
    if (difficulty <= 5) return '普通';
    if (difficulty <= 8) return '困难';
    return '极难';
  };

  const canChallenge = (challenge: Challenge) => {
    return state.realmIndex >= challenge.requiredRealm;
  };

  const startChallenge = (challenge: Challenge) => {
    if (!canChallenge(challenge)) {
      alert(`需要达到第${challenge.requiredRealm}重境界才能挑战此关！`);
      return;
    }
    
    // 模拟战斗
    const playerPower = state.xiuwei * (1 + state.spiritualRoots.find(r => r.id === state.currentSpiritualRoot)?.efficiencyBonus || 0);
    const totalEnemyPower = challenge.enemies.reduce((sum, enemy) => sum + enemy.power * enemy.count, 0);
    
    if (playerPower > totalEnemyPower * 0.8) { // 玩家有优势
      dispatch({ 
        type: 'CHALLENGE_SUCCESS', 
        level: challenge.id,
        rewards: challenge.rewards 
      });
      alert(`挑战成功！获得 ${challenge.rewards.lingshi} 灵石和 ${challenge.rewards.xiuwei} 修为！`);
      
      if (currentLevel < challenge.id) {
        setCurrentLevel(challenge.id + 1);
      }
    } else {
      alert('挑战失败！请提升修为后再试！');
    }
  };

  const displayChallenges = challenges.slice(currentLevel - 1, currentLevel + 9);

  return (
    <div className="challenges-container">
      <div className="challenges-header">
        <h2>闯关挑战</h2>
        <p>挑战各类敌人，获得丰厚奖励</p>
      </div>

      <div className="challenges-stats">
        <div className="stat-item">
          <span>当前关卡：</span>
          <span>{currentLevel}/5000</span>
        </div>
        <div className="stat-item">
          <span>已通过：</span>
          <span>{Math.max(0, currentLevel - 1)}</span>
        </div>
        <div className="stat-item">
          <span>最高境界：</span>
          <span>{getRealmName(state.realmIndex)}</span>
        </div>
      </div>

      <div className="challenges-list">
        {displayChallenges.map((challenge) => (
          <div 
            key={challenge.id} 
            className={`challenge-card ${challenge.id === currentLevel ? 'current' : ''} ${!canChallenge(challenge) ? 'locked' : ''}`}
            onClick={() => setSelectedChallenge(challenge)}
          >
            <div className="challenge-header">
              <h3 className="challenge-name">{challenge.name}</h3>
              <span 
                className="challenge-difficulty"
                style={{ color: getDifficultyColor(challenge.difficulty) }}
              >
                {getDifficultyName(challenge.difficulty)}
              </span>
            </div>
            
            <div className="challenge-info">
              <p className="challenge-desc">{challenge.desc}</p>
              <div className="challenge-requirements">
                <span>需要境界：第{challenge.requiredRealm}重</span>
                <span>敌人数量：{challenge.enemies.length}</span>
              </div>
              <div className="challenge-rewards">
                <strong>奖励：</strong>
                <span>灵石 {challenge.rewards.lingshi}</span>
                <span>修为 {challenge.rewards.xiuwei}</span>
                {challenge.rewards.items && (
                  <span>道具 {challenge.rewards.items.join(', ')}</span>
                )}
              </div>
            </div>

            <div className="challenge-actions">
              {canChallenge(challenge) ? (
                <button 
                  className="btn btnPrimary"
                  onClick={(e) => {
                    e.stopPropagation();
                    startChallenge(challenge);
                  }}
                >
                  {challenge.id === currentLevel ? '开始挑战' : '重新挑战'}
                </button>
              ) : (
                <button className="btn" disabled>
                  境界不足
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="challenges-navigation">
        <button 
          className="btn btnSecondary"
          onClick={() => setCurrentLevel(Math.max(1, currentLevel - 10))}
          disabled={currentLevel <= 1}
        >
          上一页
        </button>
        <span className="page-info">
          第 {Math.floor((currentLevel - 1) / 10) + 1} 页
        </span>
        <button 
          className="btn btnSecondary"
          onClick={() => setCurrentLevel(Math.min(4991, currentLevel + 10))}
          disabled={currentLevel >= 4991}
        >
          下一页
        </button>
      </div>

      {selectedChallenge && (
        <div className="challenge-detail-modal" onClick={() => setSelectedChallenge(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedChallenge.name}</h3>
            <p>{selectedChallenge.desc}</p>
            <div className="enemy-list">
              <strong>敌人信息：</strong>
              {selectedChallenge.enemies.map((enemy, index) => (
                <div key={index} className="enemy-item">
                  {enemy.name} - 战力: {enemy.power} x{enemy.count}
                </div>
              ))}
            </div>
            <button 
              className="btn btnPrimary"
              onClick={() => {
                startChallenge(selectedChallenge);
                setSelectedChallenge(null);
              }}
            >
              开始挑战
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// 门派标签页
function SectsTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [filter, setFilter] = useState<'全部' | '已加入' | '可加入'>('全部');
  const [selectedSect, setSelectedSect] = useState<Sect | null>(null);

  const getSectColor = (starLevel: number) => {
    const colors = {
      1: '#10b981', // 绿色
      2: '#3b82f6', // 蓝色
      3: '#8b5cf6', // 紫色
      4: '#f59e0b', // 橙色
      5: '#ef4444'  // 红色
    };
    return colors[starLevel as keyof typeof colors] || '#6b7280';
  };

  const getSectStars = (starLevel: number) => {
    return '⭐'.repeat(starLevel);
  };

  const canJoin = (sect: Sect) => {
    return !sect.joined && 
           state.realmIndex >= sect.minRealmIndex &&
           (sect.maxRealmIndex === undefined || state.realmIndex <= sect.maxRealmIndex) &&
           state.lingshi >= sect.entryCost &&
           !state.currentSect;
  };

  const handleJoinSect = (sect: Sect) => {
    if (!canJoin(sect)) {
      alert('条件不足，无法加入此门派！');
      return;
    }
    
    dispatch({ type: 'JOIN_SECT', sectId: sect.id });
  };

  const handleLeaveSect = () => {
    if (!state.currentSect) return;
    
    if (confirm('确定要退出当前门派吗？门派等级和贡献将会重置。')) {
      dispatch({ type: 'LEAVE_SECT' });
    }
  };

  const handleUpgradeSect = () => {
    const currentSect = state.currentSect ? state.sects.find(s => s.id === state.currentSect) : null;
    if (!currentSect) return;
    
    const cost = currentSect.level * 5000;
    if (state.lingshi < cost) {
      alert(`灵石不足！需要 ${cost} 灵石`);
      return;
    }
    
    dispatch({ type: 'UPGRADE_SECT_LEVEL' });
  };

  const filteredSects = state.sects.filter(sect => {
    if (filter === '已加入') return sect.joined;
    if (filter === '可加入') return canJoin(sect);
    return true;
  });

  const currentSect = state.currentSect ? state.sects.find(s => s.id === state.currentSect) : null;

  return (
    <div className="panel">
      <h3>门派系统</h3>
      
      {/* 当前门派信息 */}
      {currentSect && (
        <div style={{ 
          marginBottom: '20px', 
          background: 'var(--panel2)', 
          padding: '20px', 
          borderRadius: '12px',
          border: `2px solid ${getSectColor(currentSect.starLevel)}`
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
            <div>
              <h4 style={{ margin: '0 0 10px 0', color: getSectColor(currentSect.starLevel) }}>
                {currentSect.name} {getSectStars(currentSect.starLevel)}
              </h4>
              <p style={{ margin: '0', color: 'var(--muted)', fontSize: '14px' }}>{currentSect.desc}</p>
            </div>
            <button 
              className="btn"
              onClick={handleLeaveSect}
              style={{ 
                background: 'rgba(239,68,68,0.1)', 
                color: '#f87171', 
                border: '1px solid rgba(239,68,68,0.3)' 
              }}
            >
              退出门派
            </button>
          </div>
          
          {/* 门派加成 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '15px' }}>
            {currentSect.benefits.efficiencyBonus && (
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px' }}>
                <span>修炼加成</span>
                <span style={{ color: '#60a5fa' }}>+{(currentSect.benefits.efficiencyBonus * 100).toFixed(1)}%</span>
              </div>
            )}
            {currentSect.benefits.breakthroughBonus && (
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px' }}>
                <span>突破加成</span>
                <span style={{ color: '#fbbf24' }}>+{(currentSect.benefits.breakthroughBonus * 100).toFixed(1)}%</span>
              </div>
            )}
            {currentSect.benefits.adventureBonus && (
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px' }}>
                <span>历练加成</span>
                <span style={{ color: '#34d399' }}>+{(currentSect.benefits.adventureBonus * 100).toFixed(1)}%</span>
              </div>
            )}
            {currentSect.benefits.alchemyBonus && (
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px' }}>
                <span>炼丹加成</span>
                <span style={{ color: '#8b5cf6' }}>+{(currentSect.benefits.alchemyBonus * 100).toFixed(1)}%</span>
              </div>
            )}
          </div>
          
          {/* 门派等级和贡献 */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div>
              <span style={{ color: 'var(--muted)', marginRight: '8px' }}>门派等级:</span>
              <span style={{ color: 'var(--text)', fontWeight: 'bold' }}>{currentSect.level}</span>
            </div>
            <div>
              <span style={{ color: 'var(--muted)', marginRight: '8px' }}>门派贡献:</span>
              <span style={{ color: 'var(--gold)', fontWeight: 'bold' }}>{formatWan(currentSect.contribution)}</span>
            </div>
            <button 
              className="btn btnPrimary"
              onClick={handleUpgradeSect}
            >
              升级门派 ({currentSect.level * 5000}灵石)
            </button>
          </div>
        </div>
      )}

      {/* 筛选器 */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        {['全部', '已加入', '可加入'].map((f) => (
          <button
            key={f}
            className={filter === f ? 'btn btnPrimary' : 'btn'}
            onClick={() => setFilter(f as any)}
            style={{ padding: '6px 16px', fontSize: '14px' }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* 门派列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '15px' }}>
        {filteredSects.map((sect) => (
          <div 
            key={sect.id}
            className="item"
            style={{
              background: sect.joined 
                ? `linear-gradient(135deg, ${getSectColor(sect.starLevel)}20, ${getSectColor(sect.starLevel)}10)`
                : 'var(--panel)',
              border: sect.joined ? `2px solid ${getSectColor(sect.starLevel)}` : '1px solid var(--border)',
              position: 'relative'
            }}
            onClick={() => setSelectedSect(sect)}
          >
            {sect.joined && (
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: 'var(--gold)',
                color: '#000',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                已加入
              </div>
            )}
            
            <div className="itemTitle" style={{ marginBottom: '8px' }}>
              {sect.name} {getSectStars(sect.starLevel)}
            </div>
            <div className="itemSub" style={{ marginBottom: '12px', minHeight: '40px' }}>
              {sect.desc}
            </div>
            
            <div style={{ fontSize: '12px', marginBottom: '12px' }}>
              <div>📜 秘籍: {sect.secretManuals.length}种</div>
              <div>💰 入门费: {formatWan(sect.entryCost)}灵石</div>
              <div>⚔️ 要求: {state.realms[sect.minRealmIndex]?.name || '未知'} - {sect.maxRealmIndex !== undefined ? state.realms[sect.maxRealmIndex]?.name : '无限制'}</div>
            </div>
            
            {sect.joined ? (
              <div style={{ fontSize: '12px', color: '#34d399' }}>
                ✅ 已享受门派加成
              </div>
            ) : canJoin(sect) ? (
              <button 
                className="btn btnPrimary"
                onClick={(e) => {
                  e.stopPropagation();
                  handleJoinSect(sect);
                }}
                style={{ width: '100%' }}
              >
                加入门派
              </button>
            ) : (
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                {state.currentSect ? '已加入其他门派' : '条件不足'}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 门派详情模态框 */}
      {selectedSect && (
        <div className="modal-overlay" onClick={() => setSelectedSect(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ color: getSectColor(selectedSect.starLevel) }}>
              {selectedSect.name} {getSectStars(selectedSect.starLevel)}
            </h3>
            <p style={{ marginBottom: '20px' }}>{selectedSect.desc}</p>
            
            <h4>门派加成</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '20px' }}>
              {selectedSect.benefits.efficiencyBonus && (
                <div>修炼加成: +{(selectedSect.benefits.efficiencyBonus * 100).toFixed(1)}%</div>
              )}
              {selectedSect.benefits.breakthroughBonus && (
                <div>突破加成: +{(selectedSect.benefits.breakthroughBonus * 100).toFixed(1)}%</div>
              )}
              {selectedSect.benefits.adventureBonus && (
                <div>历练加成: +{(selectedSect.benefits.adventureBonus * 100).toFixed(1)}%</div>
              )}
              {selectedSect.benefits.alchemyBonus && (
                <div>炼丹加成: +{(selectedSect.benefits.alchemyBonus * 100).toFixed(1)}%</div>
              )}
            </div>
            
            <h4>门派要求</h4>
            <div style={{ marginBottom: '20px' }}>
              <div>入门费用: {formatWan(selectedSect.entryCost)}灵石</div>
              <div>境界要求: {state.realms[selectedSect.minRealmIndex]?.name || '未知'}</div>
              {selectedSect.maxRealmIndex !== undefined && (
                <div>最高境界: {state.realms[selectedSect.maxRealmIndex]?.name || '未知'}</div>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn" onClick={() => setSelectedSect(null)}>
                关闭
              </button>
              {canJoin(selectedSect) && (
                <button 
                  className="btn btnPrimary"
                  onClick={() => {
                    handleJoinSect(selectedSect);
                    setSelectedSect(null);
                  }}
                >
                  加入门派
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// 历练冒险标签页
function AdventureTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [selectedDungeon, setSelectedDungeon] = useState<string | null>(null);
  const [adventureLog, setAdventureLog] = useState<string[]>([]);

  const dungeons = generateFairyRealms();
  const currentLevel = Math.floor(state.xiuwei / 1000) + 1;

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      easy: '#10b981',
      normal: '#3b82f6', 
      hard: '#f59e0b',
      nightmare: '#ef4444'
    };
    return colors[difficulty as keyof typeof colors] || '#6b7280';
  };

  const getDifficultyName = (difficulty: string) => {
    const names = {
      easy: '简单',
      normal: '普通',
      hard: '困难', 
      nightmare: '噩梦'
    };
    return names[difficulty as keyof typeof names] || '未知';
  };

  const canExplore = (dungeon: any) => {
    return dungeon.unlocked && 
           state.yearsCultivated >= dungeon.cost.yearsCultivated &&
           (!dungeon.cost.lingshi || state.lingshi >= dungeon.cost.lingshi);
  };

  const handleExplore = (dungeon: any) => {
    if (!canExplore(dungeon)) {
      const missingResources = [];
      if (state.yearsCultivated < dungeon.cost.yearsCultivated) {
        missingResources.push(`修炼年 ${dungeon.cost.yearsCultivated - state.yearsCultivated} 年`);
      }
      if (dungeon.cost.lingshi && state.lingshi < dungeon.cost.lingshi) {
        missingResources.push(`灵石 ${dungeon.cost.lingshi - state.lingshi}`);
      }
      alert(`资源不足！需要：${missingResources.join('、')}`);
      return;
    }

    dispatch({ type: 'EXPLORE_DUNGEON', dungeonId: dungeon.id });
    
    // 添加到历练日志
    const logEntry = `[${new Date().toLocaleTimeString()}] 探索${dungeon.name}成功！获得${dungeon.rewards.lingshi}灵石和${dungeon.rewards.shengwang}声望`;
    setAdventureLog(prev => [...prev.slice(-9), logEntry]);
  };

  const clearAdventureLog = () => {
    setAdventureLog([]);
  };

  return (
    <div className="panel">
      <h3>历练冒险</h3>
      
      {/* 历练统计 */}
      <div style={{ 
        marginBottom: '20px', 
        background: 'var(--panel2)', 
        padding: '15px', 
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--accent)' }}>{currentLevel}</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>当前等级</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--gold)' }}>{state.yearsCultivated}</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>修炼年</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#34d399' }}>{state.shengwang}</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>声望</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f87171' }}>
            {dungeons.filter(d => d.clearCount > 0).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>已探索</div>
        </div>
      </div>

      {/* 历练列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '15px' }}>
        {dungeons.map((dungeon) => {
          const canExploreDungeon = canExplore(dungeon);
          
          return (
            <div 
              key={dungeon.id}
              className="item"
              style={{
                background: canExploreDungeon 
                  ? `linear-gradient(135deg, ${getDifficultyColor(dungeon.difficulty)}20, ${getDifficultyColor(dungeon.difficulty)}10)`
                  : 'var(--panel)',
                border: canExploreDungeon 
                  ? `2px solid ${getDifficultyColor(dungeon.difficulty)}`
                  : '1px solid var(--border)',
                position: 'relative',
                opacity: dungeon.unlocked ? 1 : 0.6,
                cursor: canExploreDungeon ? 'pointer' : 'not-allowed'
              }}
              onClick={() => canExploreDungeon && setSelectedDungeon(dungeon.id)}
            >
              {/* 难度标识 */}
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: getDifficultyColor(dungeon.difficulty),
                color: 'white',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                {getDifficultyName(dungeon.difficulty)}
              </div>

              {/* 已通关标识 */}
              {dungeon.clearCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: 'var(--gold)',
                  color: '#000',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  {dungeon.clearCount}次
                </div>
              )}

              <div className="itemTitle" style={{ marginBottom: '8px', paddingRight: '60px' }}>
                {dungeon.name}
              </div>
              <div className="itemSub" style={{ marginBottom: '12px', minHeight: '40px' }}>
                {dungeon.desc}
              </div>

              <div style={{ fontSize: '12px', marginBottom: '12px' }}>
                <div>⏰ 消耗: {dungeon.cost.yearsCultivated}年</div>
                {dungeon.cost.lingshi && (
                  <div>💰 费用: {formatWan(dungeon.cost.lingshi)}灵石</div>
                )}
                <div>🎁 奖励: {formatWan(dungeon.rewards.lingshi)}灵石 + {dungeon.rewards.shengwang}声望</div>
                <div>📈 效率: ×{dungeon.rewards.expRate.toFixed(1)}</div>
              </div>

              {dungeon.unlocked ? (
                canExploreDungeon ? (
                  <button 
                    className="btn btnPrimary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExplore(dungeon);
                    }}
                    style={{ width: '100%' }}
                  >
                    探索历练
                  </button>
                ) : (
                  <button 
                    className="btn"
                    disabled
                    style={{ width: '100%', opacity: 0.6 }}
                  >
                    资源不足
                  </button>
                )
              ) : (
                <button 
                  className="btn"
                  disabled
                  style={{ width: '100%', opacity: 0.6 }}
                >
                  🔒 未解锁
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* 历练日志 */}
      <div style={{ marginTop: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h4 style={{ margin: 0, fontSize: '16px' }}>历练记录</h4>
          <button 
            className="btn" 
            onClick={clearAdventureLog}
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
            height: '150px',
            overflowY: 'auto',
            fontFamily: 'Consolas, monospace',
            fontSize: '12px',
            lineHeight: '1.4'
          }}
        >
          {adventureLog.length > 0 ? (
            adventureLog.map((log, index) => (
              <div 
                key={index}
                style={{
                  color: index === adventureLog.length - 1 ? '#60a5fa' : 'rgba(248,250,252,0.8)',
                  marginBottom: '6px',
                  opacity: Math.max(0.4, 1 - (adventureLog.length - index) * 0.08)
                }}
              >
                {log}
              </div>
            ))
          ) : (
            <div style={{ color: 'rgba(248,250,252,0.5)', textAlign: 'center', padding: '20px' }}>
              还没有历练记录，开始你的冒险之旅吧！
            </div>
          )}
        </div>
      </div>

      {/* 详情模态框 */}
      {selectedDungeon && (() => {
        const dungeon = dungeons.find(d => d.id === selectedDungeon);
        if (!dungeon) return null;
        
        return (
          <div className="modal-overlay" onClick={() => setSelectedDungeon(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ color: getDifficultyColor(dungeon.difficulty) }}>
                {dungeon.name} - {getDifficultyName(dungeon.difficulty)}
              </h3>
              <p style={{ marginBottom: '20px' }}>{dungeon.desc}</p>
              
              <h4>探索条件</h4>
              <div style={{ marginBottom: '20px' }}>
                <div>修炼年: {dungeon.cost.yearsCultivated} 年</div>
                {dungeon.cost.lingshi && <div>灵石: {formatWan(dungeon.cost.lingshi)}</div>}
              </div>
              
              <h4>探索奖励</h4>
              <div style={{ marginBottom: '20px' }}>
                <div>灵石: {formatWan(dungeon.rewards.lingshi)}</div>
                <div>声望: {dungeon.rewards.shengwang}</div>
                <div>修炼加成: ×{dungeon.rewards.expRate}</div>
                {dungeon.rewards.items && (
                  <div>道具: {dungeon.rewards.items.join(', ')}</div>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button 
                  className="btn" 
                  onClick={() => setSelectedDungeon(null)}
                >
                  关闭
                </button>
                {canExplore(dungeon) && (
                  <button 
                    className="btn btnPrimary"
                    onClick={() => {
                      handleExplore(dungeon);
                      setSelectedDungeon(null);
                    }}
                  >
                    开始探索
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// 丹药系统标签页
function PillsTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [filter, setFilter] = useState<'全部' | '已拥有' | '未拥有'>('全部');
  const [sortBy, setSortBy] = useState<'品质' | '等级' | '名称'>('品质');
  
  const pills = generatePills();
  
  const filteredPills = pills.filter(pill => {
    const owned = state.inventory.some(item => item.id === pill.id);
    if (filter === '已拥有') return owned;
    if (filter === '未拥有') return !owned;
    return true;
  });

  const getQuality = (pill: any) => {
    switch (pill.rarity) {
      case 'common': return 1;
      case 'rare': return 2;
      case 'epic': return 3;
      case 'legendary': return 4;
      default: return 0;
    }
  };

  const sortedPills = [...filteredPills].sort((a, b) => {
    if (sortBy === '品质') {
      return getQuality(b) - getQuality(a);
    }
    if (sortBy === '等级') return (b.level || 0) - (a.level || 0);
    return a.name.localeCompare(b.name);
  });

  const getQualityColor = (pill: any) => {
    switch (pill.rarity) {
      case 'common': return '#888888';
      case 'rare': return '#0066cc';
      case 'epic': return '#9933cc';
      case 'legendary': return '#ff8c00';
      default: return '#ffffff';
    }
  };

  const getQualityName = (pill: any) => {
    switch (pill.rarity) {
      case 'common': return '普通';
      case 'rare': return '稀有';
      case 'epic': return '史诗';
      case 'legendary': return '传说';
      default: return '未知';
    }
  };

  const getOwnedCount = (pillId: string) => {
    const item = state.inventory.find(item => item.id === pillId);
    return item?.count || 0;
  };

  const usePill = (pill: any) => {
    const count = getOwnedCount(pill.id);
    if (count === 0) {
      alert('你没有这个丹药！');
      return;
    }
    
    // 使用丹药逻辑
    dispatch({ type: 'USE_PILL', pillId: pill.id });
    
    let effectMessage = `使用${pill.name}成功！\n效果：`;
    if (pill.effect?.xiuwei) effectMessage += `\n修为+${formatWan(pill.effect.xiuwei)}`;
    if (pill.effect?.lingshi) effectMessage += `\n灵石+${formatWan(pill.effect.lingshi)}`;
    if (pill.effect?.shengwang) effectMessage += `\n声望+${pill.effect.shengwang}`;
    if (pill.effect?.health) effectMessage += `\n生命值+${formatWan(pill.effect.health)}`;
    
    alert(effectMessage);
  };

  const buyPill = (pill: any) => {
    if (state.lingshi < pill.cost) {
      alert(`灵石不足！需要 ${formatWan(pill.cost)} 灵石`);
      return;
    }
    
    dispatch({ type: 'BUY_PILL', pillId: pill.id });
    alert(`购买${pill.name}成功！`);
  };

  return (
    <div className="panel">
      <h3>丹药系统</h3>
      
      {/* 丹药统计 */}
      <div style={{ 
        marginBottom: '20px', 
        background: 'var(--panel2)', 
        padding: '15px', 
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
            {state.inventory.filter(item => item.id.startsWith('pill')).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>丹药种类</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>
            {state.inventory.filter(item => item.id.startsWith('pill')).reduce((sum, item) => sum + item.count, 0)}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>丹药总数</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {sortedPills.filter(p => state.inventory.some(item => item.id === p.id)).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>已收集</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ef4444' }}>
            {sortedPills.length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>总种类</div>
        </div>
      </div>

      {/* 筛选和排序 */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>筛选：</span>
          {(['全部', '已拥有', '未拥有'] as const).map(f => (
            <button
              key={f}
              className={`btn ${filter === f ? 'btnPrimary' : ''}`}
              onClick={() => setFilter(f)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>排序：</span>
          {(['品质', '等级', '名称'] as const).map(s => (
            <button
              key={s}
              className={`btn ${sortBy === s ? 'btnPrimary' : ''}`}
              onClick={() => setSortBy(s)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 丹药列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '15px' }}>
        {sortedPills.map((pill) => {
          const ownedCount = getOwnedCount(pill.id);
          const qualityColor = getQualityColor(pill);
          const qualityName = getQualityName(pill);
          
          return (
            <div 
              key={pill.id} 
              className="item"
              style={{
                background: ownedCount > 0 
                  ? `linear-gradient(135deg, ${qualityColor}20, ${qualityColor}10)`
                  : 'var(--panel2)',
                border: `2px solid ${qualityColor}40`,
                position: 'relative'
              }}
            >
              {/* 品质标识 */}
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: qualityColor,
                color: 'white',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                {qualityName}
              </div>

              {/* 拥有数量 */}
              {ownedCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: 'var(--gold)',
                  color: '#000',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  ×{ownedCount}
                </div>
              )}

              <div className="itemTitle" style={{ 
                marginBottom: '8px', 
                paddingRight: '60px',
                color: qualityColor 
              }}>
                {pill.name}
              </div>
              
              <div className="itemSub" style={{ 
                marginBottom: '12px', 
                minHeight: '40px',
                fontSize: '12px' 
              }}>
                {pill.desc}
              </div>

              {/* 属性效果 */}
              <div style={{ marginBottom: '12px', fontSize: '11px' }}>
                {pill.effect?.attack && (
                  <div style={{ color: '#f87171' }}>⚔️ 攻击+{pill.effect.attack}</div>
                )}
                {pill.effect?.defense && (
                  <div style={{ color: '#60a5fa' }}>🛡️ 防御+{pill.effect.defense}</div>
                )}
                {pill.effect?.crit && (
                  <div style={{ color: '#ec4899' }}>💥 暴击+{pill.effect.crit}</div>
                )}
                {pill.effect?.lifesteal && (
                  <div style={{ color: '#8b5cf6' }}>🩸 吸血+{pill.effect.lifesteal}</div>
                )}
                {pill.effect?.combo && (
                  <div style={{ color: '#f59e0b' }}>⚡ 连击+{pill.effect.combo}</div>
                )}
                {pill.effect?.health && (
                  <div style={{ color: '#34d399' }}>❤️ 生命+{pill.effect.health}</div>
                )}
                {pill.effect?.xiuwei && (
                  <div style={{ color: '#a78bfa' }}>✨ 修为+{pill.effect.xiuwei}</div>
                )}
              </div>

              <div style={{ marginBottom: '12px', fontSize: '12px' }}>
                <div>📊 等级: {pill.level || 1}</div>
                <div>💰 价格: {formatWan(pill.cost)}灵石</div>
                <div>⏱️ 持续: {pill.duration || '永久'}</div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {ownedCount > 0 ? (
                  <button 
                    className="btn btnPrimary"
                    onClick={() => usePill(pill)}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    使用 (×{ownedCount})
                  </button>
                ) : (
                  <button 
                    className="btn"
                    onClick={() => buyPill(pill)}
                    disabled={state.lingshi < pill.cost}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    购买 ({formatWan(pill.cost)}灵石)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {sortedPills.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
          没有找到符合条件的丹药
        </div>
      )}
    </div>
  );
}

// 装备系统标签页
function EquipmentTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [filter, setFilter] = useState<'全部' | '已拥有' | '未拥有' | '已装备'>('全部');
  const [sortBy, setSortBy] = useState<'品质' | '等级' | '攻击' | '防御'>('品质');
  
  const equipment = generateEquipment();
  
  const filteredEquipment = equipment.filter(equip => {
    const owned = state.inventory.some(item => item.id === equip.id);
    const equipped = state.equippedItems.some(item => item.id === equip.id);
    
    if (filter === '已拥有') return owned;
    if (filter === '未拥有') return !owned;
    if (filter === '已装备') return equipped;
    return true;
  });

  const getQuality = (equip: any) => {
    switch (equip.quality) {
      case 'common': return 1;
      case 'rare': return 2;
      case 'epic': return 3;
      case 'legendary': return 4;
      default: return 0;
    }
  };

  const sortedEquipment = [...filteredEquipment].sort((a, b) => {
    if (sortBy === '品质') {
      return getQuality(b) - getQuality(a);
    }
    if (sortBy === '等级') return (b.level || 0) - (a.level || 0);
    if (sortBy === '攻击') return (b.stats?.attack || 0) - (a.stats?.attack || 0);
    if (sortBy === '防御') return (b.stats?.defense || 0) - (a.stats?.defense || 0);
    return a.name.localeCompare(b.name);
  });

  const getQualityColor = (equip: any) => {
    switch (equip.quality) {
      case 'common': return '#888888';
      case 'rare': return '#0066cc';
      case 'epic': return '#9933cc';
      case 'legendary': return '#ff8c00';
      default: return '#ffffff';
    }
  };

  const getQualityName = (equip: any) => {
    switch (equip.quality) {
      case 'common': return '普通';
      case 'rare': return '稀有';
      case 'epic': return '史诗';
      case 'legendary': return '传说';
      default: return '未知';
    }
  };

  const getOwnedCount = (equipId: string) => {
    const item = state.inventory.find(item => item.id === equipId);
    return item?.count || 0;
  };

  const isEquipped = (equipId: string) => {
    return state.equippedItems.some(item => item.id === equipId);
  };

  const equipItem = (equip: any) => {
    const ownedCount = getOwnedCount(equip.id);
    if (ownedCount === 0) {
      alert('你没有这个装备！');
      return;
    }
    
    dispatch({ type: 'EQUIP_ITEM', equipmentId: equip.id });
    alert(`装备${equip.name}成功！`);
  };

  const unequipItem = (equip: any) => {
    dispatch({ type: 'UNEQUIP_ITEM', equipmentId: equip.id });
    alert(`卸下${equip.name}成功！`);
  };

  const buyEquipment = (equip: any) => {
    if (state.lingshi < equip.cost) {
      alert(`灵石不足！需要 ${formatWan(equip.cost)} 灵石`);
      return;
    }
    
    dispatch({ type: 'BUY_EQUIPMENT', equipmentId: equip.id });
    alert(`购买${equip.name}成功！`);
  };

  const getSlotName = (slot: string) => {
    const slotNames: Record<string, string> = {
      weapon: '武器',
      armor: '防具',
      accessory: '饰品'
    };
    return slotNames[slot] || slot;
  };

  return (
    <div className="panel">
      <h3>装备系统</h3>
      
      {/* 装备统计 */}
      <div style={{ 
        marginBottom: '20px', 
        background: 'var(--panel2)', 
        padding: '15px', 
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
            {state.equipment.filter(e => e.equipped).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>已装备</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
            {state.inventory.filter(item => item.id.startsWith('equip')).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>装备种类</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>
            {sortedEquipment.filter(e => state.inventory.some(item => item.id === e.id)).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>已收集</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {sortedEquipment.length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>总种类</div>
        </div>
      </div>

      {/* 筛选和排序 */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>筛选：</span>
          {(['全部', '已拥有', '未拥有', '已装备'] as const).map(f => (
            <button
              key={f}
              className={`btn ${filter === f ? 'btnPrimary' : ''}`}
              onClick={() => setFilter(f)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>排序：</span>
          {(['品质', '等级', '攻击', '防御'] as const).map(s => (
            <button
              key={s}
              className={`btn ${sortBy === s ? 'btnPrimary' : ''}`}
              onClick={() => setSortBy(s)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 装备列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '15px' }}>
        {sortedEquipment.map((equip) => {
          const ownedCount = getOwnedCount(equip.id);
          const equipped = isEquipped(equip.id);
          const qualityColor = getQualityColor(equip);
          const qualityName = getQualityName(equip);
          
          return (
            <div 
              key={equip.id} 
              className="item"
              style={{
                background: equipped 
                  ? `linear-gradient(135deg, ${qualityColor}40, ${qualityColor}30)`
                  : ownedCount > 0 
                    ? `linear-gradient(135deg, ${qualityColor}20, ${qualityColor}10)`
                    : 'var(--panel2)',
                border: equipped 
                  ? `3px solid ${qualityColor}`
                  : `2px solid ${qualityColor}40`,
                position: 'relative'
              }}
            >
              {/* 品质标识 */}
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: qualityColor,
                color: 'white',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                {qualityName}
              </div>

              {/* 已装备标识 */}
              {equipped && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: 'var(--gold)',
                  color: '#000',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  已装备
                </div>
              )}

              <div className="itemTitle" style={{ 
                marginBottom: '8px', 
                paddingRight: '60px',
                color: qualityColor 
              }}>
                {equip.name}
              </div>
              
              <div className="itemSub" style={{ 
                marginBottom: '12px', 
                minHeight: '40px',
                fontSize: '12px' 
              }}>
                {equip.desc}
              </div>

              {/* 属性展示 */}
              <div style={{ marginBottom: '12px', fontSize: '11px' }}>
                {equip.bonus?.attack && (
                  <div style={{ color: '#f87171' }}>⚔️ 攻击+{equip.bonus.attack}</div>
                )}
                {equip.bonus?.defense && (
                  <div style={{ color: '#60a5fa' }}>🛡️ 防御+{equip.bonus.defense}</div>
                )}
                {equip.bonus?.health && (
                  <div style={{ color: '#34d399' }}>❤️ 生命+{formatWan(equip.bonus.health)}</div>
                )}
                {equip.bonus?.crit && (
                  <div style={{ color: '#ec4899' }}>💥 暴击+{equip.bonus.crit}</div>
                )}
                {equip.bonus?.lifesteal && (
                  <div style={{ color: '#8b5cf6' }}>🩸 吸血+{equip.bonus.lifesteal}</div>
                )}
                {equip.bonus?.combo && (
                  <div style={{ color: '#f59e0b' }}>⚡ 连击+{equip.bonus.combo}</div>
                )}
                {equip.bonus?.dodge && (
                  <div style={{ color: '#06b6d4' }}>💨 闪避+{equip.bonus.dodge}</div>
                )}
                {equip.bonus?.speed && (
                  <div style={{ color: '#a78bfa' }}>⚡ 速度+{equip.bonus.speed}</div>
                )}
                <div style={{ color: '#60a5fa' }}>⚔️ 威力: {equip.power}</div>
              </div>

              <div style={{ marginBottom: '12px', fontSize: '12px' }}>
                <div>📊 等级: {equip.level || 1}</div>
                <div>🎯 类型: {getSlotName(equip.type)}</div>
                <div>💰 价格: {formatWan(equip.cost)}灵石</div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {equipped ? (
                  <button 
                    className="btn"
                    onClick={() => unequipItem(equip)}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    卸下装备
                  </button>
                ) : ownedCount > 0 ? (
                  <button 
                    className="btn btnPrimary"
                    onClick={() => equipItem(equip)}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    装备 (×{ownedCount})
                  </button>
                ) : (
                  <button 
                    className="btn"
                    onClick={() => buyEquipment(equip)}
                    disabled={state.lingshi < equip.cost}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    购买 ({formatWan(equip.cost)}灵石)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {sortedEquipment.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
          没有找到符合条件的装备
        </div>
      )}
    </div>
  );
}

// 秘籍系统标签页
function ManualsTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [filter, setFilter] = useState<'全部' | '已学会' | '未学会'>('全部');
  const [sortBy, setSortBy] = useState<'品质' | '等级' | '效率'>('品质');
  
  const manuals = generateManuals();
  
  const filteredManuals = manuals.filter(manual => {
    if (filter === '已学会') return manual.learned;
    if (filter === '未学会') return !manual.learned;
    return true;
  });

  const sortedManuals = [...filteredManuals].sort((a, b) => {
    if (sortBy === '品质') {
      const getQuality = (id: string) => {
        if (id.includes('basic')) return 1;
        if (id.includes('advanced')) return 2;
        if (id.includes('expert')) return 3;
        if (id.includes('legendary')) return 4;
        return 0;
      };
      return getQuality(b.id) - getQuality(a.id);
    }
    if (sortBy === '等级') return (b.level || 0) - (a.level || 0);
    if (sortBy === '效率') return (b.efficiencyBonus || 1) - (a.efficiencyBonus || 1);
    return a.name.localeCompare(b.name);
  });

  const getQualityColor = (manualId: string) => {
    if (manualId.includes('basic')) return '#888888';
    if (manualId.includes('advanced')) return '#0066cc';
    if (manualId.includes('expert')) return '#9933cc';
    if (manualId.includes('legendary')) return '#ff8c00';
    return '#ffffff';
  };

  const getQualityName = (manualId: string) => {
    if (manualId.includes('basic')) return '基础';
    if (manualId.includes('advanced')) return '进阶';
    if (manualId.includes('expert')) return '高级';
    if (manualId.includes('legendary')) return '传说';
    return '未知';
  };

  const learnManual = (manual: any) => {
    if (manual.learned) {
      alert('你已经学会了这部功法！');
      return;
    }
    
    if (state.lingshi < manual.costLingshi) {
      alert(`灵石不足！需要 ${formatWan(manual.costLingshi)} 灵石`);
      return;
    }
    
    dispatch({ type: 'LEARN_MANUAL', manualId: manual.id });
    alert(`学会${manual.name}！修炼效率提升${((manual.efficiencyBonus - 1) * 100).toFixed(1)}%`);
  };

  return (
    <div className="panel">
      <h3>秘籍系统</h3>
      
      {/* 秘籍统计 */}
      <div style={{ 
        marginBottom: '20px', 
        background: 'var(--panel2)', 
        padding: '15px', 
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
            {manuals.filter(m => m.learned).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>已学会</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>
            {manuals.length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>总秘籍</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {sortedManuals.filter(m => m.learned).reduce((sum, m) => sum + (m.efficiencyBonus || 1), 0).toFixed(2)}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>总效率</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
            {Math.max(...sortedManuals.filter(m => m.learned).map(m => m.efficiencyBonus || 1), 1).toFixed(2)}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>最高效率</div>
        </div>
      </div>

      {/* 筛选和排序 */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>筛选：</span>
          {(['全部', '已学会', '未学会'] as const).map(f => (
            <button
              key={f}
              className={`btn ${filter === f ? 'btnPrimary' : ''}`}
              onClick={() => setFilter(f)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>排序：</span>
          {(['品质', '等级', '效率'] as const).map(s => (
            <button
              key={s}
              className={`btn ${sortBy === s ? 'btnPrimary' : ''}`}
              onClick={() => setSortBy(s)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 秘籍列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '15px' }}>
        {sortedManuals.map((manual) => {
          const qualityColor = getQualityColor(manual.id);
          const qualityName = getQualityName(manual.id);
          
          return (
            <div 
              key={manual.id} 
              className="item"
              style={{
                background: manual.learned 
                  ? `linear-gradient(135deg, ${qualityColor}30, ${qualityColor}20)`
                  : `linear-gradient(135deg, ${qualityColor}20, ${qualityColor}10)`,
                border: `2px solid ${qualityColor}40`,
                position: 'relative'
              }}
            >
              {/* 品质标识 */}
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: qualityColor,
                color: 'white',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                {qualityName}
              </div>

              {/* 已学会标识 */}
              {manual.learned && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: 'var(--gold)',
                  color: '#000',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  已学会
                </div>
              )}

              <div className="itemTitle" style={{ 
                marginBottom: '8px', 
                paddingRight: '60px',
                color: qualityColor 
              }}>
                {manual.name}
              </div>
              
              <div className="itemSub" style={{ 
                marginBottom: '12px', 
                minHeight: '40px',
                fontSize: '12px' 
              }}>
                {manual.desc}
              </div>

              <div style={{ marginBottom: '12px', fontSize: '11px' }}>
                <div style={{ color: '#34d399' }}>✨ 效率加成: +{((manual.efficiencyBonus - 1) * 100).toFixed(1)}%</div>
                <div style={{ color: '#60a5fa' }}>📚 修炼等级: {manual.level || 1}</div>
                <div style={{ color: '#f59e0b' }}>💰 学习费用: {formatWan(manual.costLingshi)}灵石</div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {manual.learned ? (
                  <button 
                    className="btn"
                    disabled
                    style={{ flex: 1, fontSize: '12px', opacity: 0.6 }}
                  >
                    已学会
                  </button>
                ) : (
                  <button 
                    className="btn btnPrimary"
                    onClick={() => learnManual(manual)}
                    disabled={state.lingshi < manual.costLingshi}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    学习 ({formatWan(manual.costLingshi)}灵石)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {sortedManuals.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
          没有找到符合条件的秘籍
        </div>
      )}
    </div>
  );
}

// 活动系统标签页
function ActivitiesTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [filter, setFilter] = useState<'全部' | '每日' | '每周' | '限时'>('全部');
  const [showCompleted, setShowCompleted] = useState(true);
  
  const activities = generateActivities();
  
  const filteredActivities = activities.filter(activity => {
    if (filter === '每日') return activity.type === 'daily';
    if (filter === '每周') return activity.type === 'weekly';
    if (filter === '限时') return activity.type === 'limited';
    return true;
  }).filter(activity => showCompleted || !activity.completed);

  const getTypeColor = (type: string) => {
    if (type === 'daily') return '#10b981';
    if (type === 'weekly') return '#3b82f6';
    if (type === 'limited') return '#f59e0b';
    return '#6b7280';
  };

  const getTypeName = (type: string) => {
    if (type === 'daily') return '每日活动';
    if (type === 'weekly') return '每周活动';
    if (type === 'limited') return '限时活动';
    return '未知';
  };

  const getTimeRemaining = (endTime: number) => {
    const now = Date.now();
    const remaining = endTime - now;
    if (remaining <= 0) return '已结束';
    
    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}天${hours % 24}小时`;
    return `${hours}小时`;
  };

  const claimReward = (activity: any) => {
    if (!activity.completed) {
      alert('活动尚未完成！');
      return;
    }
    
    if (activity.claimed) {
      alert('奖励已领取！');
      return;
    }
    
    dispatch({ type: 'CLAIM_ACTIVITY_REWARD', activityId: activity.id });
    alert(`领取${activity.name}奖励成功！\n获得${activity.rewards.lingshi}灵石和${activity.rewards.shengwang}声望`);
  };

  return (
    <div className="panel">
      <h3>限时活动</h3>
      
      {/* 活动统计 */}
      <div style={{ 
        marginBottom: '20px', 
        background: 'var(--panel2)', 
        padding: '15px', 
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
            {activities.filter(a => a.completed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>已完成</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>
            {activities.filter(a => a.completed && !a.claimed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>待领取</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
            {activities.filter(a => !a.completed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>进行中</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {activities.length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>总活动</div>
        </div>
      </div>

      {/* 筛选选项 */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>类型：</span>
          {(['全部', '每日', '每周', '限时'] as const).map(f => (
            <button
              key={f}
              className={`btn ${filter === f ? 'btnPrimary' : ''}`}
              onClick={() => setFilter(f)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            type="checkbox"
            id="showCompleted"
            checked={showCompleted}
            onChange={(e) => setShowCompleted(e.target.checked)}
            style={{ marginRight: '5px' }}
          />
          <label htmlFor="showCompleted" style={{ fontSize: '14px', color: 'var(--text)' }}>
            显示已完成
          </label>
        </div>
      </div>

      {/* 活动列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '15px' }}>
        {filteredActivities.map((activity) => {
          const typeColor = getTypeColor(activity.type);
          const typeName = getTypeName(activity.type);
          const timeRemaining = getTimeRemaining(activity.endTime);
          
          return (
            <div 
              key={activity.id} 
              className="item"
              style={{
                background: activity.claimed 
                  ? 'var(--panel)'
                  : activity.completed 
                    ? `linear-gradient(135deg, ${typeColor}20, ${typeColor}10)`
                    : `linear-gradient(135deg, ${typeColor}30, ${typeColor}20)`,
                border: activity.claimed 
                  ? '1px solid var(--border)'
                  : `2px solid ${typeColor}40`,
                position: 'relative'
              }}
            >
              {/* 活动类型标识 */}
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: typeColor,
                color: 'white',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                {typeName}
              </div>

              {/* 状态标识 */}
              {activity.claimed && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: '#6b7280',
                  color: 'white',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  已领取
                </div>
              )}
              {activity.completed && !activity.claimed && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: 'var(--gold)',
                  color: '#000',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  待领取
                </div>
              )}

              <div className="itemTitle" style={{ 
                marginBottom: '8px', 
                paddingRight: '80px',
                color: activity.claimed ? 'var(--muted)' : typeColor 
              }}>
                {activity.name}
              </div>
              
              <div className="itemSub" style={{ 
                marginBottom: '12px', 
                minHeight: '40px',
                fontSize: '12px',
                color: activity.claimed ? 'var(--muted)' : 'var(--text)'
              }}>
                {activity.desc}
              </div>

              {/* 奖励信息 */}
              <div style={{ marginBottom: '12px', fontSize: '11px' }}>
                <div style={{ color: '#3b82f6' }}>💰 灵石奖励: {formatWan(activity.rewards.lingshi)}</div>
                <div style={{ color: '#f59e0b' }}>⭐ 声望奖励: {activity.rewards.shengwang}</div>
                <div style={{ color: '#ef4444' }}>⏰ 剩余时间: {timeRemaining}</div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {activity.claimed ? (
                  <button 
                    className="btn"
                    disabled
                    style={{ flex: 1, fontSize: '12px', opacity: 0.6 }}
                  >
                    已完成
                  </button>
                ) : activity.completed ? (
                  <button 
                    className="btn btnPrimary"
                    onClick={() => claimReward(activity)}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    领取奖励
                  </button>
                ) : (
                  <button 
                    className="btn"
                    disabled
                    style={{ flex: 1, fontSize: '12px', opacity: 0.6 }}
                  >
                    进行中
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
          没有找到符合条件的活动
        </div>
      )}
    </div>
  );
}

// 成就系统标签页
function AchievementsTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [filter, setFilter] = useState<'全部' | '已完成' | '未完成'>('全部');
  const [sortBy, setSortBy] = useState<'稀有度' | '类别'>('稀有度');
  
  const achievements = generateAchievements();
  
  const filteredAchievements = achievements.filter(achievement => {
    if (filter === '已完成') return achievement.completed;
    if (filter === '未完成') return !achievement.completed;
    return true;
  });

  const sortedAchievements = [...filteredAchievements].sort((a, b) => {
    if (sortBy === '稀有度') {
      const getRarity = (rarity: string) => {
        if (rarity === 'common') return 1;
        if (rarity === 'rare') return 2;
        if (rarity === 'epic') return 3;
        if (rarity === 'legendary') return 4;
        return 0;
      };
      return getRarity(b.rarity) - getRarity(a.rarity);
    }
    if (sortBy === '类别') return (a.category || '').localeCompare(b.category || '');
    return a.name.localeCompare(b.name);
  });

  const getRarityColor = (rarity: string) => {
    if (rarity === 'common') return '#888888';
    if (rarity === 'rare') return '#0066cc';
    if (rarity === 'epic') return '#9933cc';
    if (rarity === 'legendary') return '#ff8c00';
    return '#ffffff';
  };

  const getRarityName = (rarity: string) => {
    if (rarity === 'common') return '普通';
    if (rarity === 'rare') return '稀有';
    if (rarity === 'epic') return '史诗';
    if (rarity === 'legendary') return '传说';
    return '未知';
  };

  const getCategoryName = (category: string) => {
    const categoryNames: Record<string, string> = {
      cultivation: '修炼',
      adventure: '历练',
      collection: '收集',
      special: '特殊'
    };
    return categoryNames[category] || category;
  };

  const claimReward = (achievement: any) => {
    if (!achievement.completed) {
      alert('成就尚未完成！');
      return;
    }
    
    if (achievement.claimed) {
      alert('奖励已领取！');
      return;
    }
    
    dispatch({ type: 'CLAIM_ACHIEVEMENT_REWARD', achievementId: achievement.id });
    alert(`领取${achievement.name}奖励成功！\n获得${achievement.lingshi}灵石${achievement.shengwang ? `和${achievement.shengwang}声望` : ''}`);
  };

  return (
    <div className="panel">
      <h3>成就系统</h3>
      
      {/* 成就统计 */}
      <div style={{ 
        marginBottom: '20px', 
        background: 'var(--panel2)', 
        padding: '15px', 
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
            {achievements.filter(a => a.completed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>已完成</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>
            {achievements.filter(a => a.completed && !a.claimed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>待领取</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
            {achievements.length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>总成就</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#8b5cf6' }}>
            {Math.round((achievements.filter(a => a.completed).length / achievements.length) * 100)}%
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>完成度</div>
        </div>
      </div>

      {/* 筛选和排序 */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>筛选：</span>
          {(['全部', '已完成', '未完成'] as const).map(f => (
            <button
              key={f}
              className={`btn ${filter === f ? 'btnPrimary' : ''}`}
              onClick={() => setFilter(f)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>排序：</span>
          {(['稀有度', '类别'] as const).map(s => (
            <button
              key={s}
              className={`btn ${sortBy === s ? 'btnPrimary' : ''}`}
              onClick={() => setSortBy(s)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 成就列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
        {sortedAchievements.map((achievement) => {
          const rarityColor = getRarityColor(achievement.rarity);
          const rarityName = getRarityName(achievement.rarity);
          const categoryName = getCategoryName(achievement.category);
          
          return (
            <div 
              key={achievement.id} 
              className="item"
              style={{
                background: achievement.claimed 
                  ? 'var(--panel)'
                  : achievement.completed 
                    ? `linear-gradient(135deg, ${rarityColor}30, ${rarityColor}20)`
                    : 'var(--panel2)',
                border: achievement.claimed 
                  ? '1px solid var(--border)'
                  : `2px solid ${rarityColor}40`,
                position: 'relative',
                opacity: achievement.completed ? 1 : 0.7
              }}
            >
              {/* 稀有度标识 */}
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: rarityColor,
                color: 'white',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                {rarityName}
              </div>

              {/* 状态标识 */}
              {achievement.claimed && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: '#6b7280',
                  color: 'white',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  已领取
                </div>
              )}
              {achievement.completed && !achievement.claimed && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: 'var(--gold)',
                  color: '#000',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  待领取
                </div>
              )}

              <div className="itemTitle" style={{ 
                marginBottom: '8px', 
                paddingRight: '60px',
                color: achievement.claimed ? 'var(--muted)' : rarityColor 
              }}>
                {achievement.name}
              </div>
              
              <div className="itemSub" style={{ 
                marginBottom: '12px', 
                minHeight: '40px',
                fontSize: '12px',
                color: achievement.claimed ? 'var(--muted)' : 'var(--text)'
              }}>
                {achievement.desc}
              </div>

              {/* 目标和奖励 */}
              <div style={{ marginBottom: '12px', fontSize: '11px' }}>
                <div style={{ color: '#60a5fa' }}>🎯 类别: {categoryName}</div>
                <div style={{ color: '#10b981' }}>📊 目标: {achievement.target}</div>
                <div style={{ color: '#3b82f6' }}>💰 奖励: {formatWan(achievement.lingshi)}灵石</div>
                {achievement.shengwang && (
                  <div style={{ color: '#f59e0b' }}>⭐ 声望: +{achievement.shengwang}</div>
                )}
                {achievement.xiuwei && (
                  <div style={{ color: '#8b5cf6' }}>✨ 修为: +{formatWan(achievement.xiuwei)}</div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {achievement.claimed ? (
                  <button 
                    className="btn"
                    disabled
                    style={{ flex: 1, fontSize: '12px', opacity: 0.6 }}
                  >
                    已领取
                  </button>
                ) : achievement.completed ? (
                  <button 
                    className="btn btnPrimary"
                    onClick={() => claimReward(achievement)}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    领取奖励
                  </button>
                ) : (
                  <button 
                    className="btn"
                    disabled
                    style={{ flex: 1, fontSize: '12px', opacity: 0.6 }}
                  >
                    未完成
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {sortedAchievements.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
          没有找到符合条件的成就
        </div>
      )}
    </div>
  );
}

// 任务系统标签页
function QuestsTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [filter, setFilter] = useState<'全部' | '可接取' | '进行中' | '已完成'>('全部');
  
  const quests = generateQuests();
  
  const filteredQuests = quests.filter(quest => {
    if (filter === '可接取') return !quest.accepted && !quest.completed;
    if (filter === '进行中') return quest.accepted && !quest.completed;
    if (filter === '已完成') return quest.completed;
    return true;
  });

  const getTypeColor = (type: string) => {
    if (type === 'main') return '#ef4444';
    if (type === 'side') return '#3b82f6';
    if (type === 'daily') return '#10b981';
    if (type === 'weekly') return '#f59e0b';
    return '#6b7280';
  };

  const getTypeName = (type: string) => {
    if (type === 'main') return '主线';
    if (type === 'side') return '支线';
    if (type === 'daily') return '每日';
    if (type === 'weekly') return '每周';
    return '未知';
  };

  const acceptQuest = (quest: any) => {
    if (quest.accepted) {
      alert('任务已接取！');
      return;
    }
    
    dispatch({ type: 'ACCEPT_QUEST', questId: quest.id });
    alert(`接取任务${quest.name}成功！`);
  };

  const completeQuest = (quest: any) => {
    if (!quest.accepted) {
      alert('请先接取任务！');
      return;
    }
    
    if (quest.completed) {
      alert('任务已完成！');
      return;
    }
    
    dispatch({ type: 'COMPLETE_QUEST', questId: quest.id });
    alert(`完成任务${quest.name}成功！\n获得${quest.rewards.lingshi}灵石和${quest.rewards.shengwang}声望`);
  };

  return (
    <div className="panel">
      <h3>任务系统</h3>
      
      {/* 任务统计 */}
      <div style={{ 
        marginBottom: '20px', 
        background: 'var(--panel2)', 
        padding: '15px', 
        borderRadius: '12px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '12px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ef4444' }}>
            {quests.filter(q => q.type === 'main' && q.completed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>主线完成</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>
            {quests.filter(q => q.type === 'side' && q.completed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>支线完成</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>
            {quests.filter(q => q.accepted && !q.completed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>进行中</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>
            {quests.filter(q => !q.accepted && !q.completed).length}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>可接取</div>
        </div>
      </div>

      {/* 筛选选项 */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: 'var(--text)' }}>筛选：</span>
          {(['全部', '可接取', '进行中', '已完成'] as const).map(f => (
            <button
              key={f}
              className={`btn ${filter === f ? 'btnPrimary' : ''}`}
              onClick={() => setFilter(f)}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* 任务列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '15px' }}>
        {filteredQuests.map((quest) => {
          const typeColor = getTypeColor(quest.type);
          const typeName = getTypeName(quest.type);
          
          return (
            <div 
              key={quest.id} 
              className="item"
              style={{
                background: quest.completed 
                  ? 'var(--panel)'
                  : quest.accepted 
                    ? `linear-gradient(135deg, ${typeColor}30, ${typeColor}20)`
                    : `linear-gradient(135deg, ${typeColor}20, ${typeColor}10)`,
                border: quest.completed 
                  ? '1px solid var(--border)'
                  : `2px solid ${typeColor}40`,
                position: 'relative'
              }}
            >
              {/* 任务类型标识 */}
              <div style={{
                position: 'absolute',
                top: '8px',
                right: '8px',
                background: typeColor,
                color: 'white',
                padding: '2px 6px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold'
              }}>
                {typeName}
              </div>

              {/* 状态标识 */}
              {quest.completed && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: '#6b7280',
                  color: 'white',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  已完成
                </div>
              )}
              {quest.accepted && !quest.completed && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  background: '#10b981',
                  color: 'white',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  fontWeight: 'bold'
                }}>
                  进行中
                </div>
              )}

              <div className="itemTitle" style={{ 
                marginBottom: '8px', 
                paddingRight: '60px',
                color: quest.completed ? 'var(--muted)' : typeColor 
              }}>
                {quest.name}
              </div>
              
              <div className="itemSub" style={{ 
                marginBottom: '12px', 
                minHeight: '40px',
                fontSize: '12px',
                color: quest.completed ? 'var(--muted)' : 'var(--text)'
              }}>
                {quest.desc}
              </div>

              {/* 目标和奖励 */}
              <div style={{ marginBottom: '12px', fontSize: '11px' }}>
                <div style={{ color: '#60a5fa' }}>📊 目标: {quest.requirement}</div>
                <div style={{ color: '#10b981' }}>🎯 等级需求: {quest.levelRequirement || 1}</div>
                <div style={{ color: '#3b82f6' }}>💰 灵石奖励: {formatWan(quest.rewards.lingshi)}</div>
                <div style={{ color: '#f59e0b' }}>⭐ 声望奖励: {quest.rewards.shengwang}</div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {quest.completed ? (
                  <button 
                    className="btn"
                    disabled
                    style={{ flex: 1, fontSize: '12px', opacity: 0.6 }}
                  >
                    已完成
                  </button>
                ) : quest.accepted ? (
                  <button 
                    className="btn btnPrimary"
                    onClick={() => completeQuest(quest)}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    完成任务
                  </button>
                ) : (
                  <button 
                    className="btn"
                    onClick={() => acceptQuest(quest)}
                    style={{ flex: 1, fontSize: '12px' }}
                  >
                    接取任务
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredQuests.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
          没有找到符合条件的任务
        </div>
      )}
    </div>
  );
}

// 设置标签页
function Settings({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<any> }) {
  const [showGmPanel, setShowGmPanel] = useState(false);
  const [gmCodeInput, setGmCodeInput] = useState('');
  const [gmAuthenticated, setGmAuthenticated] = useState(false);
  const [showMoreGmOptions, setShowMoreGmOptions] = useState(false);
  const [customAmount, setCustomAmount] = useState({ lingshi: '', xiuwei: '', yearsCultivated: '', shengwang: '' });
  const [showCustomization, setShowCustomization] = useState({ avatar: false, character: false, background: false });
  const [customAssets, setCustomAssets] = useState({
    avatar: localStorage.getItem('customAvatar') || '',
    character: localStorage.getItem('customCharacter') || '',
    background: localStorage.getItem('customBackground') || ''
  });

  const handleGmVerify = () => {
    if (gmCodeInput === 'lw2b') {
      setGmAuthenticated(true);
      dispatch({ type: 'GM_ADD_RESOURCE', resource: 'lingshi', amount: 1000000 });
      dispatch({ type: 'GM_ADD_RESOURCE', resource: 'xiuwei', amount: 1000000 });
      dispatch({ type: 'GM_ADD_RESOURCE', resource: 'yearsCultivated', amount: 1000 });
      alert('GM模式已激活！获得100万灵石、100万修为和1000修炼年！');
      setShowGmPanel(false);
      setGmCodeInput('');
    } else {
      alert('GM码错误！');
    }
  };

  const handleGmAddResource = (resource: string, amount: number) => {
    dispatch({ type: 'GM_ADD_RESOURCE', resource, amount });
    alert(`成功添加 ${amount} ${resource}！`);
  };

  const handleCustomAdd = (resource: string) => {
    const amount = parseInt(customAmount[resource as keyof typeof customAmount]);
    if (isNaN(amount) || amount <= 0) {
      alert('请输入有效的正数！');
      return;
    }
    dispatch({ type: 'GM_ADD_RESOURCE', resource, amount });
    alert(`成功添加 ${amount} ${resource}！`);
    setCustomAmount({ ...customAmount, [resource]: '' });
  };

  const handleResourceChange = (resource: string, value: string) => {
    setCustomAmount({ ...customAmount, [resource]: value });
  };

  // 自定义资源处理函数
  const handleFileUpload = (type: 'avatar' | 'character' | 'background') => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = type === 'avatar' ? 'image/*' : type === 'character' ? 'image/*' : 'image/*';
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      // 检查文件大小 (最大5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('文件大小不能超过5MB！');
        return;
      }

      // 检查文件格式
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        alert('请使用 JPEG、PNG、GIF 或 WebP 格式的图片！');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        
        // 保存到localStorage
        localStorage.setItem(`custom${type.charAt(0).toUpperCase() + type.slice(1)}`, result);
        setCustomAssets(prev => ({ ...prev, [type]: result }));
        
        // 应用到界面
        applyCustomAsset(type, result);
        
        alert(`${type === 'avatar' ? '头像' : type === 'character' ? '打坐人物' : '背景'}已更新！`);
      };
      reader.readAsDataURL(file);
    };
    
    input.click();
  };

  const applyCustomAsset = (type: string, url: string) => {
    switch(type) {
      case 'avatar':
        // 更新头像显示
        const avatarElements = document.querySelectorAll('.avatar');
        avatarElements.forEach(el => {
          (el as HTMLElement).style.backgroundImage = `url(${url})`;
          (el as HTMLElement).style.backgroundSize = 'cover';
          (el as HTMLElement).style.backgroundPosition = 'center';
        });
        break;
      
      case 'character':
        // 更新打坐人物
        const characterElements = document.querySelectorAll('.meditation-character');
        characterElements.forEach(el => {
          (el as HTMLElement).style.backgroundImage = `url(${url})`;
          (el as HTMLElement).style.backgroundSize = 'contain';
          (el as HTMLElement).style.backgroundRepeat = 'no-repeat';
          (el as HTMLElement).style.backgroundPosition = 'center';
        });
        break;
      
      case 'background':
        // 更新背景
        document.body.style.backgroundImage = `url(${url})`;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundAttachment = 'fixed';
        break;
    }
  };

  const resetCustomAsset = (type: 'avatar' | 'character' | 'background') => {
    localStorage.removeItem(`custom${type.charAt(0).toUpperCase() + type.slice(1)}`);
    setCustomAssets(prev => ({ ...prev, [type]: '' }));
    
    // 重置为默认样式
    switch(type) {
      case 'avatar':
        const avatarElements = document.querySelectorAll('.avatar');
        avatarElements.forEach(el => {
          (el as HTMLElement).style.backgroundImage = '';
        });
        break;
      
      case 'character':
        const characterElements = document.querySelectorAll('.meditation-character');
        characterElements.forEach(el => {
          (el as HTMLElement).style.backgroundImage = '';
        });
        break;
      
      case 'background':
        document.body.style.backgroundImage = '';
        break;
    }
    
    alert(`${type === 'avatar' ? '头像' : type === 'character' ? '打坐人物' : '背景'}已重置为默认！`);
  };

  // 应用已保存的自定义资源
  React.useEffect(() => {
    Object.entries(customAssets).forEach(([type, url]) => {
      if (url) {
        applyCustomAsset(type, url);
      }
    });
  }, []);

  return (
    <div className="panel">
      <h3>游戏设置</h3>
      
      {/* 界面自定义 */}
      <div className="item">
        <div className="itemTitle">界面自定义</div>
        <div className="itemSub">个性化您的游戏界面</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
          
          {/* 自定义头像 */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>🎭 自定义头像</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '10px' }}>
              支持：JPEG、PNG、GIF、WebP | 最大：5MB | 建议：200x200px
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                className="btn"
                onClick={() => handleFileUpload('avatar')}
              >
                {customAssets.avatar ? '更换头像' : '上传头像'}
              </button>
              {customAssets.avatar && (
                <button 
                  className="btn"
                  style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}
                  onClick={() => resetCustomAsset('avatar')}
                >
                  重置
                </button>
              )}
            </div>
            {customAssets.avatar && (
              <div style={{ 
                marginTop: '8px', 
                padding: '8px', 
                background: 'rgba(34, 197, 94, 0.1)', 
                borderRadius: '4px',
                fontSize: '12px',
                color: '#22c55e'
              }}>
                ✅ 已设置自定义头像
              </div>
            )}
          </div>

          {/* 自定义打坐人物 */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>🧘 自定义打坐人物</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '10px' }}>
              支持：JPEG、PNG、GIF、WebP | 最大：5MB | 建议：300x400px
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                className="btn"
                onClick={() => handleFileUpload('character')}
              >
                {customAssets.character ? '更换人物' : '上传人物'}
              </button>
              {customAssets.character && (
                <button 
                  className="btn"
                  style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}
                  onClick={() => resetCustomAsset('character')}
                >
                  重置
                </button>
              )}
            </div>
            {customAssets.character && (
              <div style={{ 
                marginTop: '8px', 
                padding: '8px', 
                background: 'rgba(34, 197, 94, 0.1)', 
                borderRadius: '4px',
                fontSize: '12px',
                color: '#22c55e'
              }}>
                ✅ 已设置自定义打坐人物
              </div>
            )}
          </div>

          {/* 自定义背景 */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>🖼️ 自定义背景</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '10px' }}>
              支持：JPEG、PNG、GIF、WebP | 最大：5MB | 建议：1920x1080px
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                className="btn"
                onClick={() => handleFileUpload('background')}
              >
                {customAssets.background ? '更换背景' : '上传背景'}
              </button>
              {customAssets.background && (
                <button 
                  className="btn"
                  style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}
                  onClick={() => resetCustomAsset('background')}
                >
                  重置
                </button>
              )}
            </div>
            {customAssets.background && (
              <div style={{ 
                marginTop: '8px', 
                padding: '8px', 
                background: 'rgba(34, 197, 94, 0.1)', 
                borderRadius: '4px',
                fontSize: '12px',
                color: '#22c55e'
              }}>
                ✅ 已设置自定义背景
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GM管理 */}
      <div className="item" style={{ marginTop: '20px' }}>
        <div className="itemTitle">游戏管理</div>
        <div className="itemSub">GM功能和管理选项</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
          {!gmAuthenticated ? (
            <button 
              className="btn"
              onClick={() => setShowGmPanel(!showGmPanel)}
            >
              GM验证
            </button>
          ) : (
            <button 
              className="btn btnPrimary"
              onClick={() => setShowMoreGmOptions(!showMoreGmOptions)}
            >
              GM管理面板 {showMoreGmOptions ? '▲' : '▼'}
            </button>
          )}
          
          {showGmPanel && !gmAuthenticated && (
            <div style={{ 
              background: 'rgba(0,0,0,0.3)', 
              padding: '15px', 
              borderRadius: '8px',
              marginTop: '10px'
            }}>
              <input
                type="text"
                value={gmCodeInput}
                onChange={(e) => setGmCodeInput(e.target.value)}
                placeholder="请输入GM码"
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: 4,
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.1)',
                  color: 'var(--text)',
                  marginBottom: '10px'
                }}
              />
              <button 
                className="btn btnPrimary"
                onClick={handleGmVerify}
              >
                验证GM码
              </button>
            </div>
          )}
          
          {gmAuthenticated && showMoreGmOptions && (
            <div style={{ 
              background: 'rgba(0,0,0,0.3)', 
              padding: '15px', 
              borderRadius: '8px',
              marginTop: '10px'
            }}>
              <div style={{ marginBottom: '15px', fontWeight: 'bold' }}>GM资源管理</div>
              
              {/* 快捷添加 */}
              <div style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '8px' }}>快捷添加：</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  <button className="btn" onClick={() => handleGmAddResource('lingshi', 1000000)}>
                    +100万灵石
                  </button>
                  <button className="btn" onClick={() => handleGmAddResource('xiuwei', 1000000)}>
                    +100万修为
                  </button>
                  <button className="btn" onClick={() => handleGmAddResource('yearsCultivated', 1000)}>
                    +1000修炼年
                  </button>
                  <button className="btn" onClick={() => handleGmAddResource('shengwang', 10000)}>
                    +1万声望
                  </button>
                </div>
              </div>

              {/* 自定义数量 */}
              <div style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '8px' }}>自定义数量：</div>
                <div style={{ display: 'grid', gap: '10px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="number"
                      placeholder="灵石数量"
                      value={customAmount.lingshi}
                      onChange={(e) => handleResourceChange('lingshi', e.target.value)}
                      style={{
                        flex: 1,
                        padding: '6px',
                        borderRadius: 4,
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'rgba(255,255,255,0.1)',
                        color: 'var(--text)'
                      }}
                    />
                    <button 
                      className="btn btnPrimary"
                      onClick={() => handleCustomAdd('lingshi')}
                    >
                      添加
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="number"
                      placeholder="修为数量"
                      value={customAmount.xiuwei}
                      onChange={(e) => handleResourceChange('xiuwei', e.target.value)}
                      style={{
                        flex: 1,
                        padding: '6px',
                        borderRadius: 4,
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'rgba(255,255,255,0.1)',
                        color: 'var(--text)'
                      }}
                    />
                    <button 
                      className="btn btnPrimary"
                      onClick={() => handleCustomAdd('xiuwei')}
                    >
                      添加
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="number"
                      placeholder="修炼年数量"
                      value={customAmount.yearsCultivated}
                      onChange={(e) => handleResourceChange('yearsCultivated', e.target.value)}
                      style={{
                        flex: 1,
                        padding: '6px',
                        borderRadius: 4,
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'rgba(255,255,255,0.1)',
                        color: 'var(--text)'
                      }}
                    />
                    <button 
                      className="btn btnPrimary"
                      onClick={() => handleCustomAdd('yearsCultivated')}
                    >
                      添加
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="number"
                      placeholder="声望数量"
                      value={customAmount.shengwang}
                      onChange={(e) => handleResourceChange('shengwang', e.target.value)}
                      style={{
                        flex: 1,
                        padding: '6px',
                        borderRadius: 4,
                        border: '1px solid rgba(255,255,255,0.2)',
                        background: 'rgba(255,255,255,0.1)',
                        color: 'var(--text)'
                      }}
                    />
                    <button 
                      className="btn btnPrimary"
                      onClick={() => handleCustomAdd('shengwang')}
                    >
                      添加
                    </button>
                  </div>
                </div>
              </div>

              {/* 减少资源 */}
              <div style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '8px' }}>减少资源：</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  <button 
                    className="btn" 
                    style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
                    onClick={() => handleGmAddResource('lingshi', -1000000)}
                  >
                    -100万灵石
                  </button>
                  <button 
                    className="btn" 
                    style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
                    onClick={() => handleGmAddResource('xiuwei', -1000000)}
                  >
                    -100万修为
                  </button>
                  <button 
                    className="btn" 
                    style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
                    onClick={() => handleGmAddResource('yearsCultivated', -1000)}
                  >
                    -1000修炼年
                  </button>
                  <button 
                    className="btn" 
                    style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
                    onClick={() => handleGmAddResource('shengwang', -10000)}
                  >
                    -1万声望
                  </button>
                </div>
              </div>

              {/* 账号操作 */}
              <div>
                <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '8px' }}>账号操作：</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    className="btn"
                    onClick={() => {
                      if (confirm('确定要清空所有资源吗？')) {
                        dispatch({ type: 'GM_ADD_RESOURCE', resource: 'lingshi', amount: -state.lingshi });
                        dispatch({ type: 'GM_ADD_RESOURCE', resource: 'xiuwei', amount: -state.xiuwei });
                        dispatch({ type: 'GM_ADD_RESOURCE', resource: 'yearsCultivated', amount: -state.yearsCultivated });
                        dispatch({ type: 'GM_ADD_RESOURCE', resource: 'shengwang', amount: -state.shengwang });
                        alert('所有资源已清空！');
                      }
                    }}
                    style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)' }}
                  >
                    清空资源
                  </button>
                  <button 
                    className="btn"
                    onClick={() => {
                      if (confirm('确定要完全重置账号吗？所有进度将丢失！')) {
                        dispatch({ type: 'RESET' });
                        alert('账号已完全重置！');
                      }
                    }}
                    style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
                  >
                    重置账号
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {gmAuthenticated && (
            <div style={{ 
              color: '#34d399', 
              padding: '10px', 
              background: 'rgba(52,211,153,0.1)',
              borderRadius: '4px',
              border: '1px solid rgba(52,211,153,0.3)',
              textAlign: 'center'
            }}>
              ✅ GM模式已激活
            </div>
          )}
        </div>
      </div>
      
      {/* 存档管理 */}
      <div className="item" style={{ marginTop: '20px' }}>
        <div className="itemTitle">存档管理</div>
        <div className="itemSub">游戏数据的导入导出</div>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => {
            const saveData = localStorage.getItem('xiuzhen_save_secure');
            if (saveData) {
              navigator.clipboard.writeText(saveData);
              alert('存档已复制到剪贴板！');
            } else {
              alert('没有找到存档数据！');
            }
          }}>
            复制存档
          </button>
          <button className="btn" onClick={() => {
            const input = prompt('请粘贴存档数据：');
            if (input) {
              dispatch({ type: 'IMPORT_SAVE', saveText: input });
              alert('存档导入成功！');
            }
          }}>
            导入存档
          </button>
          <button 
            className="btn"
            onClick={() => {
              if (confirm('确定要重置游戏吗？所有进度将丢失！')) {
                dispatch({ type: 'RESET' });
                alert('游戏已重置！');
              }
            }}
            style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
          >
            重置游戏
          </button>
        </div>
      </div>

      {/* 游戏设置 */}
      <div className="item" style={{ marginTop: '20px' }}>
        <div className="itemTitle">游戏设置</div>
        <div className="itemSub">基础游戏选项配置</div>
        <div style={{ marginTop: '10px' }}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input type="checkbox" defaultChecked />
              <span>自动保存（每30秒）</span>
            </label>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input type="checkbox" defaultChecked />
              <span>音效开启</span>
            </label>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input type="checkbox" defaultChecked />
              <span>动画效果</span>
            </label>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>
              数据显示格式
              <select style={{ marginLeft: '10px', padding: '4px', borderRadius: '4px', background: 'var(--panel)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                <option>简化</option>
                <option>详细</option>
                <option>科学计数</option>
              </select>
            </label>
          </div>
          <button className="btn btnPrimary" onClick={() => alert('设置已保存！')}>
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CompleteWorkingApp() {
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
    }, 5000); // 改为5秒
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

  return (
    <div className="app">
      {/* 顶部状态栏 */}
      <div className="header">
        <div className="header-left">
          <div className="player-info-section">
            <div className="player-display">
              <button 
                className="player-name-btn"
                onClick={() => setShowNameEdit(!showNameEdit)}
              >
                <span className="player-name">{state.playerName || '修真者'}</span>
                <span className="edit-icon">✏️</span>
              </button>
              <div className="player-badges">
                <span className="realm-badge" style={{ 
                  background: getRealmBadgeColor(state.realmIndex),
                  color: '#fff'
                }}>
                  {getRealmName(state.realmIndex)}
                </span>
                <span className="level-badge">
                  Lv.{Math.floor(state.xiuwei / 1000) + 1}
                </span>
              </div>
            </div>
            
            {showNameEdit && (
              <div className="name-edit-panel">
                <div className="edit-header">
                  <h4>修改道号</h4>
                </div>
                <div className="edit-content">
                  <input
                    type="text"
                    value={tempPlayerName}
                    onChange={(e) => setTempPlayerName(e.target.value)}
                    placeholder="输入您的道号"
                    className="name-input"
                    maxLength={12}
                  />
                  <div className="edit-buttons">
                    <button 
                      className="btn btn-secondary"
                      onClick={() => {
                        setShowNameEdit(false);
                        setTempPlayerName(state.playerName || '修真者');
                      }}
                    >
                      取消
                    </button>
                    <button 
                      className="btn btn-primary"
                      onClick={() => {
                        const newName = tempPlayerName.trim() || '修真者';
                        dispatch({ type: 'UPDATE_PLAYER_NAME', name: newName });
                        setShowNameEdit(false);
                      }}
                    >
                      确定
                    </button>
                  </div>
                </div>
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
        {tab === '修炼' && <CultivationTab state={state} dispatch={dispatch} />}
        {tab === '储物' && <InventoryTab state={state} />}
        {tab === '灵根' && <SpiritualRoots state={state} dispatch={dispatch} />}
        {tab === '功法' && <CultivationMethods state={state} dispatch={dispatch} />}
        {tab === '洞府' && <CaveDwellingTab state={state} dispatch={dispatch} />}
        {tab === '仙缘' && <FairyRealmsTab state={state} dispatch={dispatch} />}
        {tab === '丹药' && <PillsTab state={state} dispatch={dispatch} />}
        {tab === '装备' && <EquipmentTab state={state} dispatch={dispatch} />}
        {tab === '宠物' && <PetsTab state={state} dispatch={dispatch} />}
        {tab === '秘籍' && <ManualsTab state={state} dispatch={dispatch} />}
        {tab === '历练' && <AdventureTab state={state} dispatch={dispatch} />}
        {tab === '活动' && <ActivitiesTab state={state} dispatch={dispatch} />}
        {tab === '门派' && <SectsTab state={state} dispatch={dispatch} />}
        {tab === '成就' && <AchievementsTab state={state} dispatch={dispatch} />}
        {tab === '任务' && <QuestsTab state={state} dispatch={dispatch} />}
        {tab === '闯关' && <ChallengesTab state={state} dispatch={dispatch} />}
        {tab === '日志' && <CultivationLog state={state} />}
        {tab === '设置' && <Settings state={state} dispatch={dispatch} />}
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