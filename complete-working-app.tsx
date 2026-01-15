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
        `感悟天地，修为有所精进`,
        `吐纳练气，心境更加清明`,
        `打坐冥想，灵力缓缓增长`,
        `感悟大道，修为突破在近`,
        `灵气环绕，修为日渐精深`,
        `心境平和，道心稳固`
      ];
      
      const randomEvent = randomEvents[Math.floor(Math.random() * randomEvents.length)];
      const newLog = `[${new Date().toLocaleTimeString()}] ${randomEvent}`;
      
      setLogs(prev => [...prev.slice(-9), newLog]);
    }, 6000);

    const handleClearLog = () => {
      setLogs([`[${new Date().toLocaleTimeString()}] 日志已清空`]);
    };

    window.addEventListener('clearCultivationLog', handleClearLog);

    return () => {
      clearInterval(interval);
      window.removeEventListener('clearCultivationLog', handleClearLog);
    };
  }, [state]);

  return (
    <>
      {logs.map((log, index) => (
        <div 
          key={index}
          style={{
            color: index === logs.length - 1 ? '#60a5fa' : 'rgba(248,250,252,0.8)',
            marginBottom: '6px',
            opacity: Math.max(0.4, 1 - (logs.length - index) * 0.08)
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
      
      {/* 修仙日志 */}
      <div style={{ marginTop: '30px' }}>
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
            height: '200px',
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

  return (
    <div className="panel">
      <h3>储物空间</h3>
      
      {/* 角色属性面板 */}
      <div style={{ marginBottom: '20px', background: 'var(--panel2)', padding: '15px', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 15px 0', color: 'var(--gold)' }}>角色属性</h4>
        <div className="status-grid">
          <div className="status-item">
            <div className="status-label">境界</div>
            <div className="status-value">{getRealmName(state.realmIndex)}</div>
          </div>
          <div className="status-item">
            <div className="status-label">等级</div>
            <div className="status-value">{getLevel(state.xiuwei)}</div>
          </div>
          <div className="status-item">
            <div className="status-label">修为</div>
            <div className="status-value">{formatNumber(state.xiuwei)}</div>
          </div>
          <div className="status-item">
            <div className="status-label">灵石</div>
            <div className="status-value">{formatWan(state.lingshi)}</div>
          </div>
          <div className="status-item">
            <div className="status-label">声望</div>
            <div className="status-value">{formatWan(state.shengwang)}</div>
          </div>
          <div className="status-item">
            <div className="status-label">修炼年</div>
            <div className="status-value">{formatWan(state.yearsCultivated)}</div>
          </div>
          <div className="status-item">
            <div className="status-label">当前灵根</div>
            <div className="status-value">{state.spiritualRoots.find(r => r.id === state.currentSpiritualRoot)?.name || '未知'}</div>
          </div>
          <div className="status-item">
            <div className="status-label">功法数量</div>
            <div className="status-value">{state.cultivationMethods.filter(m => m.learned).length}</div>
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

// 简化版的其他标签页
function SimpleTab({ title, data }: { title: string; data?: any[] }) {
  return (
    <div className="panel">
      <h3>{title}</h3>
      {data ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
          {data.slice(0, 6).map((item, index) => (
            <div key={index} className="item" style={{ background: 'var(--panel2)' }}>
              <div className="itemTitle">{item.name || `${title} ${index + 1}`}</div>
              <div className="itemSub">{item.desc || `${title}描述`}</div>
            </div>
          ))}
          <div className="item" style={{ background: 'var(--panel2)', textAlign: 'center', padding: '20px' }}>
            <div className="itemTitle">更多内容</div>
            <div className="itemSub">敬请期待...</div>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>此系统内容开发中...</p>
          <p>敬请期待更多精彩内容！</p>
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

  return (
    <div className="panel">
      <h3>游戏设置</h3>
      
      {/* 界面自定义 */}
      <div className="item">
        <div className="itemTitle">界面自定义</div>
        <div className="itemSub">个性化您的游戏界面</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
          <button 
            className="btn"
            onClick={() => {
              const avatarBtn = document.querySelector('.header-right button') as HTMLElement;
              avatarBtn?.click();
            }}
          >
            自定义头像
          </button>
          <button 
            className="btn"
            onClick={() => alert('打坐人物自定义功能开发中...')}
          >
            自定义打坐人物
          </button>
          <button 
            className="btn"
            onClick={() => alert('背景图片自定义功能开发中...')}
          >
            自定义背景
          </button>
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
        {tab === '修炼' && <CultivationTab state={state} dispatch={dispatch} />}
        {tab === '储物' && <InventoryTab state={state} />}
        {tab === '灵根' && <SpiritualRoots state={state} dispatch={dispatch} />}
        {tab === '功法' && <CultivationMethods state={state} dispatch={dispatch} />}
        {tab === '洞府' && <CaveDwellingTab state={state} dispatch={dispatch} />}
        {tab === '仙缘' && <FairyRealmsTab state={state} dispatch={dispatch} />}
        {tab === '丹药' && <SimpleTab title="丹药系统" data={generatePills()} />}
        {tab === '装备' && <SimpleTab title="装备系统" data={generateEquipment()} />}
        {tab === '宠物' && <PetsTab state={state} dispatch={dispatch} />}
        {tab === '秘籍' && <SimpleTab title="秘籍系统" data={generateSecretManuals()} />}
        {tab === '历练' && <SimpleTab title="历练冒险" />}
        {tab === '活动' && <SimpleTab title="限时活动" data={generateActivities()} />}
        {tab === '门派' && <SimpleTab title="门派系统" data={generateSects()} />}
        {tab === '成就' && <SimpleTab title="成就系统" data={generateAchievements()} />}
        {tab === '任务' && <SimpleTab title="任务系统" data={generateQuests()} />}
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