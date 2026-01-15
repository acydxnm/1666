import React, { useState, useEffect, useCallback } from 'react';
import { defaultState, GameState } from './state';
import { gameReducer, GameAction } from './reducer';
import { formatWan } from './format';
import { secureSave, secureLoad, exportSecureSaveString, importSecureSaveString } from './secure-persist';
import { SimpleAudioControls, playSimpleSound } from './simple-audio-system';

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
    <div className="avatar" onClick={onAvatarClick} style={{ cursor: 'pointer' }}>
      <svg width="120" height="120" viewBox="0 0 120 120" style={{ margin: '0 auto', display: 'block' }}>
        {/* 背景 */}
        <circle cx="60" cy="60" r="55" fill="#2d3748" stroke="#4a5568" strokeWidth="2"/>
        
        {/* 身体 */}
        <ellipse cx="60" cy="85" rx="25" ry="20" fill={avatarStyle.robeColor} stroke="#1a202c" strokeWidth="1"/>
        
        {/* 头部 */}
        <circle cx="60" cy="45" r="15" fill="#fdbcb4" stroke="#8b7355" strokeWidth="1"/>
        
        {/* 头发 */}
        <path d="M45 35 Q60 30 75 35 Q75 40 60 38 Q45 40 45 35" fill={avatarStyle.hairColor}/>
        
        {/* 眼睛 */}
        <circle cx="53" cy="43" r="2" fill="#000"/>
        <circle cx="67" cy="43" r="2" fill="#000"/>
        
        {/* 修炼光环 */}
        <circle cx="60" cy="60" r="50" fill="none" stroke="#4ade80" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" values="50;55;50" dur="3s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite"/>
        </circle>
      </svg>
      <div className="avatar-name">{state.playerName || '修真者'}</div>
      <div className="avatar-level">{getLevel(state.xiuwei)}级</div>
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

function StatusBar({ state }: { state: GameState }) {
  return (
    <div className="status-bar">
      <div className="status-item">
        <div className="status-label">境界</div>
        <div className="status-value">{getRealmName(state.realmIndex)}</div>
      </div>
      <div className="status-item">
        <div className="status-label">修为</div>
        <div className="status-value">{formatWan(state.xiuwei)}</div>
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
    </div>
  );
}

function ProgressPanel({ state, countdown, pct }: { state: GameState; countdown: number; pct: number }) {
  const realm = state.realms[state.realmIndex];
  const nextRealm = state.realms[state.realmIndex + 1];
  
  return (
    <div className="panel progressPanel">
      <div className="progress-header">
        <div className="realm-info">
          <div className="realm-name">{getRealmName(state.realmIndex)}</div>
          <div className="level-info">第{getLevel(state.xiuwei)}层</div>
        </div>
        <div className="progress-text">
          <div>修为：{formatNumber(state.xiuwei)} / {formatNumber(nextRealm?.needXiuwei ?? Infinity)}</div>
          <div>突破倒计时：{countdown}s</div>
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
  );
}

function MeditatingFigure({ isActive }: { isActive: boolean }) {
  return (
    <div className="meditating-container">
      <div className="meditation-placeholder">
        <div className="placeholder-icon">🧘‍♂️</div>
        <div className="placeholder-text">打坐人物</div>
        <div className="placeholder-size">全屏宽度 x 高度</div>
        <div className="placeholder-format">支持GIF/PNG格式</div>
      </div>
      <div className="meditating-status">
        {isActive ? '正在打坐修炼中...' : '修炼已暂停'}
      </div>
    </div>
  );
}

function CultivationTab({ state, dispatch, countdown, pct }: { state: GameState; dispatch: React.Dispatch<GameAction>; countdown: number; pct: number }) {
  return (
    <>
      <ProgressPanel state={state} countdown={countdown} pct={pct} />
      
      <div className="panel meditation-panel">
        <div className="meditation-header">
          <h3>打坐修炼</h3>
          <div className="meditation-info">
            <div>每秒+{formatWan(state.derived.gainPerTick)}修为</div>
            <div>效率+{Math.round((state.derived.efficiency - 1) * 100)}%</div>
          </div>
        </div>
        
        <div className="meditation-content">
          <MeditatingFigure isActive={true} />
        </div>
      </div>

      <div className="panel card">
        <h3>修炼选项</h3>
        
        <div className="item">
          <div className="itemTitle">闭关修炼</div>
          <div className="itemSub">消耗时间，大量提升修为和境界</div>
          <div className="row">
            <div className="muted">消耗：10年修炼</div>
            <button 
              className="btn btnPrimary" 
              onClick={() => { playSimpleSound('click'); dispatch({ type: 'RETREAT' }); }}
            >
              闭关
            </button>
          </div>
        </div>

        <div className="item">
          <div className="itemTitle">顿悟</div>
          <div className="itemSub">机缘巧合，修为暴涨</div>
          <div className="row">
            <div className="muted">需要：完成一次闭关</div>
            <button 
              className="btn btnPrimary" 
              onClick={() => { playSimpleSound('click'); dispatch({ type: 'INSIGHT' }); }}
            >
              顿悟
            </button>
          </div>
        </div>

        <div className="item">
          <div className="itemTitle">境界突破</div>
          <div className="itemSub">消耗资源，突破到下一境界</div>
          <div className="row">
            <div className="muted">消耗：50年修炼</div>
            <button 
              className="btn btnPrimary" 
              onClick={() => { playSimpleSound('click'); dispatch({ type: 'BREAKTHROUGH' }); }}
            >
              突破
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function InventoryTab({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  return (
    <div className="panel card">
      <h3>储物袋</h3>
      <StatusBar state={state} />
      
      <div className="item">
        <div className="itemTitle">资源统计</div>
        <div className="itemSub">
          总修炼时间：{formatWan(state.yearsCultivated)}年 | 
          当前境界：{getRealmName(state.realmIndex)} ({getLevel(state.xiuwei)}级)
        </div>
      </div>
    </div>
  );
}

function SpiritualRoots({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const changeRoot = (rootId: string) => {
    dispatch({ type: 'CHANGE_SPIRITUAL_ROOT', rootId });
  };

  return (
    <div className="panel card">
      <h3>灵根</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        灵根决定修炼效率，可以洗髓更换
      </div>
      <div className="list">
        {state.spiritualRoots.map((root) => (
          <div key={root.id} className={'item ' + (root.owned ? 'root-owned' : '')}>
            <div className="row">
              <div>
                <div className="itemTitle">
                  {root.name}
                  <span style={{ 
                    marginLeft: 8, 
                    fontSize: 11, 
                    color: root.rarity === 'legendary' ? 'var(--gold)' : 
                           root.rarity === 'epic' ? '#b19cd9' : 
                           root.rarity === 'rare' ? '#87ceeb' : 'var(--muted)' 
                  }}>
                    [{root.rarity === 'legendary' ? '传说' : 
                      root.rarity === 'epic' ? '史诗' : 
                      root.rarity === 'rare' ? '稀有' : '普通'}]
                  </span>
                </div>
                <div className="itemSub">{root.desc}</div>
                <div className="itemSub">
                  效率+{Math.round((root.efficiencyBonus - 1) * 100)}% | 
                  突破+{Math.round((root.breakthroughBonus - 1) * 100)}% | 
                  修炼+{Math.round((root.cultivationBonus - 1) * 100)}%
                </div>
                {root.cost > 0 && (
                  <div className="itemSub">洗髓费用：{formatWan(root.cost)}灵石</div>
                )}
              </div>
              <button
                className={'btn ' + (root.owned ? '' : 'btnPrimary')}
                onClick={() => changeRoot(root.id)}
                disabled={!root.unlocked || state.lingshi < root.cost}
              >
                {root.owned ? '已拥有' : root.unlocked ? '洗髓' : '未解锁'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CultivationMethods({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const learnMethod = (methodId: string) => {
    dispatch({ type: 'LEARN_CULTIVATION_METHOD', methodId });
  };

  const methodsByType = state.cultivationMethods.reduce((acc, method) => {
    if (!acc[method.type]) acc[method.type] = [];
    acc[method.type].push(method);
    return acc;
  }, {} as Record<string, typeof state.cultivationMethods>);

  return (
    <div className="panel card">
      <h3>功法</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        学习功法可以提升修炼效率和突破成功率
      </div>
      
      {Object.entries(methodsByType).map(([type, methods]) => (
        <div key={type} style={{ marginBottom: 16 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--gold)' }}>
            {type === 'basic' ? '基础功法' : 
             type === 'elemental' ? '元素功法' : 
             type === 'advanced' ? '进阶功法' : '至尊功法'}
          </h4>
          <div className="list">
            {methods.map((method) => (
              <div key={method.id} className={'item quality-' + method.rarity}>
                <div className="row">
                  <div>
                    <div className="itemTitle">
                      {method.name}
                      <span style={{ 
                        marginLeft: 8, 
                        fontSize: 11, 
                        color: method.rarity === 'legendary' ? 'var(--gold)' : 
                               method.rarity === 'epic' ? '#b19cd9' : 
                               method.rarity === 'rare' ? '#87ceeb' : 'var(--muted)' 
                      }}>
                        [{method.rarity === 'legendary' ? '传说' : 
                          method.rarity === 'epic' ? '史诗' : 
                          method.rarity === 'rare' ? '稀有' : '普通'}]
                      </span>
                    </div>
                    <div className="itemSub">{method.desc}</div>
                    <div className="itemSub">
                      效率+{Math.round((method.efficiencyBonus - 1) * 100)}% | 
                      突破+{Math.round((method.breakthroughBonus - 1) * 100)}% | 
                      修炼+{Math.round((method.cultivationBonus - 1) * 100)}%
                    </div>
                    <div className="itemSub">学习费用：{formatWan(method.cost)}灵石</div>
                  </div>
                  <button
                    className={'btn ' + (method.learned ? '' : 'btnPrimary')}
                    onClick={() => learnMethod(method.id)}
                    disabled={!method.unlocked || method.learned || state.lingshi < method.cost}
                  >
                    {method.learned ? '已学会' : method.unlocked ? '学习' : '未解锁'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function CaveDwellingSystem({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const buildDwelling = (dwellingId: string) => {
    dispatch({ type: 'BUILD_CAVE_DWELLING', dwellingId });
  };

  const upgradeDwelling = (dwellingId: string) => {
    dispatch({ type: 'UPGRADE_CAVE_DWELLING', dwellingId });
  };

  return (
    <div className="panel card">
      <h3>洞府</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        建造和升级洞府建筑，提供修炼加成
      </div>
      <div className="list">
        {state.caveDwellings.map((dwelling) => (
          <div key={dwelling.id} className={'item ' + (dwelling.built ? 'dwelling-built' : '')}>
            <div className="row">
              <div>
                <div className="itemTitle">
                  {dwelling.name} 
                  {dwelling.built && ` (${dwelling.currentLevel}/${dwelling.maxLevel}级)`}
                </div>
                <div className="itemSub">{dwelling.desc}</div>
                <div className="itemSub">
                  效率+{Math.round((dwelling.efficiencyBonus - 1) * 100)}% | 
                  突破+{Math.round((dwelling.breakthroughBonus - 1) * 100)}% | 
                  修炼+{Math.round((dwelling.cultivationBonus - 1) * 100)}%
                </div>
                {!dwelling.built ? (
                  <div className="itemSub">
                    建造费用：{formatWan(dwelling.buildCost.lingshi)}灵石
                    {dwelling.buildCost.wood && ` + ${dwelling.buildCost.wood}木材`}
                    {dwelling.buildCost.stone && ` + ${dwelling.buildCost.stone}石材`}
                  </div>
                ) : (
                  <div className="itemSub">
                    升级费用：{formatWan(dwelling.upgradeCost.lingshi)}灵石
                  </div>
                )}
              </div>
              {!dwelling.built ? (
                <button
                  className="btn btnPrimary"
                  onClick={() => buildDwelling(dwelling.id)}
                  disabled={!dwelling.unlocked || state.lingshi < dwelling.buildCost.lingshi}
                >
                  建造
                </button>
              ) : dwelling.currentLevel < dwelling.maxLevel ? (
                <button
                  className="btn btnPrimary"
                  onClick={() => upgradeDwelling(dwelling.id)}
                  disabled={state.lingshi < dwelling.upgradeCost.lingshi}
                >
                  升级
                </button>
              ) : (
                <button className="btn" disabled>满级</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PillsSystem({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const usePill = (pillId: string) => {
    dispatch({ type: 'USE_PILL', pillId });
  };

  const buyPill = (pillId: string, count: number) => {
    dispatch({ type: 'BUY_PILL', pillId, count });
  };

  const pillsByType = state.pills.reduce((acc, pill) => {
    if (!acc[pill.type]) acc[pill.type] = [];
    acc[pill.type].push(pill);
    return acc;
  }, {} as Record<string, typeof state.pills>);

  return (
    <div className="panel card">
      <h3>丹药</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        使用丹药可以快速提升修为和修炼效率
      </div>
      
      {Object.entries(pillsByType).map(([type, pills]) => (
        <div key={type} style={{ marginBottom: 16 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--gold)' }}>
            {type === 'cultivation' ? '修炼丹药' : 
             type === 'recovery' ? '恢复丹药' : 
             type === 'mental' ? '心境丹药' : 
             type === 'breakthrough' ? '突破丹药' : 
             type === 'protection' ? '防护丹药' : '至尊丹药'}
          </h4>
          <div className="list">
            {pills.map((pill) => (
              <div key={pill.id} className={'item quality-' + pill.rarity}>
                <div className="row">
                  <div>
                    <div className="itemTitle">
                      {pill.name}
                      <span style={{ 
                        marginLeft: 8, 
                        fontSize: 11, 
                        color: pill.rarity === 'legendary' ? 'var(--gold)' : 
                               pill.rarity === 'epic' ? '#b19cd9' : 
                               pill.rarity === 'rare' ? '#87ceeb' : 'var(--muted)' 
                      }}>
                        [{pill.rarity === 'legendary' ? '传说' : 
                          pill.rarity === 'epic' ? '史诗' : 
                          pill.rarity === 'rare' ? '稀有' : '普通'}]
                      </span>
                    </div>
                    <div className="itemSub">{pill.desc}</div>
                    <div className="itemSub">
                      {pill.effect.xiuwei && ` 修为+${formatWan(pill.effect.xiuwei)}`}
                      {pill.effect.efficiency && ` 效率+${Math.round((pill.effect.efficiency - 1) * 100)}%`}
                      {pill.effect.breakthrough && ` 突破+${Math.round((pill.effect.breakthrough - 1) * 100)}%`}
                      {pill.effect.cultivation && ` 修炼+${Math.round((pill.effect.cultivation - 1) * 100)}%`}
                      {pill.effect.health && ` 恢复+${pill.effect.health}`}
                      {pill.duration && ` 持续${Math.round(pill.duration / 60000)}分钟`}
                    </div>
                    <div className="itemSub">拥有：{pill.owned}个 | 单价：{formatWan(pill.cost)}灵石</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {pill.owned > 0 && (
                      <button
                        className="btn btnPrimary"
                        onClick={() => usePill(pill.id)}
                      >
                        使用
                      </button>
                    )}
                    <button
                      className="btn"
                      onClick={() => buyPill(pill.id, 1)}
                      disabled={!pill.unlocked || state.lingshi < pill.cost}
                    >
                      购买
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function AdventuresSystem({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const startAdventure = () => {
    dispatch({ type: 'ADVENTURE' });
  };

  const exploreDungeon = (dungeonId: string) => {
    dispatch({ type: 'EXPLORE_DUNGEON', dungeonId });
  };

  const dungeonsByDifficulty = state.dungeons.reduce((acc, dungeon) => {
    if (!acc[dungeon.difficulty]) acc[dungeon.difficulty] = [];
    acc[dungeon.difficulty].push(dungeon);
    return acc;
  }, {} as Record<string, typeof state.dungeons>);

  return (
    <div className="panel card">
      <h3>历练</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        外出历练可以获得资源、装备和稀有材料
      </div>

      <div className="item">
        <div className="itemTitle">外出历练</div>
        <div className="itemSub">有概率获得资源、材料或奇遇事件</div>
        <div style={{ marginTop: 10 }} className="row">
          <div className="muted">消耗：20 修炼年</div>
          <button className="btn btnPrimary" onClick={startAdventure}>
            出发历练
          </button>
        </div>
      </div>

      {Object.entries(dungeonsByDifficulty).map(([difficulty, dungeons]) => (
        <div key={difficulty} style={{ marginBottom: 16 }}>
          <h4 style={{ 
            margin: '0 0 8px', 
            fontSize: 13, 
            color: difficulty === 'nightmare' ? 'var(--danger)' : 
                   difficulty === 'hard' ? '#ff9800' : 
                   difficulty === 'normal' ? 'var(--ok)' : 'var(--accent)' 
          }}>
            {difficulty === 'nightmare' ? '噩梦难度' : 
             difficulty === 'hard' ? '困难难度' : 
             difficulty === 'normal' ? '普通难度' : '简单难度'}
          </h4>
          <div className="list">
            {dungeons.map((dungeon) => (
              <div key={dungeon.id} className={'item ' + (dungeon.unlocked ? 'dungeon-unlocked' : 'dungeon-locked')}>
                <div className="row">
                  <div>
                    <div className="itemTitle">{dungeon.name}</div>
                    <div className="itemSub">{dungeon.desc}</div>
                    <div className="itemSub">
                      消耗: {dungeon.cost.yearsCultivated}修炼年
                      {dungeon.cost.lingshi && ` + ${dungeon.cost.lingshi}灵石`}
                    </div>
                    <div className="itemSub">
                      奖励: {formatWan(dungeon.rewards.lingshi)}灵石 + {dungeon.rewards.shengwang}声望
                      {dungeon.rewards.items && ` + 稀有物品`}
                      {dungeon.clearCount > 0 && ` (已通关${dungeon.clearCount}次)`}
                    </div>
                  </div>
                  <button
                    className="btn btnPrimary"
                    onClick={() => exploreDungeon(dungeon.id)}
                    disabled={Boolean(!dungeon.unlocked || state.yearsCultivated < dungeon.cost.yearsCultivated || 
                             (dungeon.cost.lingshi && state.lingshi < dungeon.cost.lingshi))}
                  >
                    {!dungeon.unlocked ? '未解锁' : '探索'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function AchievementsSystem({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const claimAchievement = (achievementId: string) => {
    dispatch({ type: 'CLAIM_ACHIEVEMENT', achievementId });
  };

  const achievementsByCategory = state.achievements.reduce((acc, achievement) => {
    if (!acc[achievement.category]) acc[achievement.category] = [];
    acc[achievement.category].push(achievement);
    return acc;
  }, {} as Record<string, typeof state.achievements>);

  return (
    <div className="panel card">
      <h3>成就</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        完成各种成就获得丰厚奖励
      </div>
      
      {Object.entries(achievementsByCategory).map(([category, achievements]) => (
        <div key={category} style={{ marginBottom: 16 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--gold)' }}>
            {category === 'cultivation' ? '修炼成就' : 
             category === 'adventure' ? '历练成就' : 
             category === 'collection' ? '收集成就' : '特殊成就'}
          </h4>
          <div className="list">
            {achievements.slice(0, 5).map((achievement) => (
              <div key={achievement.id} className={'item ' + (achievement.completed ? 'achievement-completed' : '')}>
                <div className="row">
                  <div>
                    <div className="itemTitle">
                      {achievement.name}
                      <span style={{ 
                        marginLeft: 8, 
                        fontSize: 11, 
                        color: achievement.rarity === 'legendary' ? 'var(--gold)' : 
                               achievement.rarity === 'epic' ? '#b19cd9' : 
                               achievement.rarity === 'rare' ? '#87ceeb' : 'var(--muted)' 
                      }}>
                        [{achievement.rarity === 'legendary' ? '传说' : 
                          achievement.rarity === 'epic' ? '史诗' : 
                          achievement.rarity === 'rare' ? '稀有' : '普通'}]
                      </span>
                    </div>
                    <div className="itemSub">{achievement.desc}</div>
                    <div className="itemSub">
                      进度：{Math.min(achievement.progress, achievement.target)}/{achievement.target} 
                      ({Math.round((Math.min(achievement.progress, achievement.target) / achievement.target) * 100)}%)
                    </div>
                    {achievement.rewards && (
                      <div className="itemSub">
                        奖励：{achievement.rewards.lingshi && ` ${achievement.rewards.lingshi}灵石`}
                        {achievement.rewards.shengwang && ` ${achievement.rewards.shengwang}声望`}
                        {achievement.rewards.xiuwei && ` ${formatWan(achievement.rewards.xiuwei)}修为`}
                      </div>
                    )}
                  </div>
                  <button
                    className={'btn ' + (achievement.claimed ? '' : achievement.completed ? 'btnPrimary' : '')}
                    onClick={() => claimAchievement(achievement.id)}
                    disabled={!achievement.completed || achievement.claimed}
                  >
                    {achievement.claimed ? '已领取' : 
                     !achievement.completed ? '未完成' : '领取'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function QuestsSystem({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const acceptQuest = (questId: string) => {
    dispatch({ type: 'ACCEPT_QUEST', questId });
  };

  const claimQuest = (questId: string) => {
    dispatch({ type: 'CLAIM_QUEST', questId });
  };

  const availableQuests = state.quests.filter(q => !q.accepted && q.minLevel <= getLevel(state.xiuwei));
  const activeQuests = state.quests.filter(q => q.accepted && !q.completed);
  const completedQuests = state.quests.filter(q => q.completed && !q.claimed);

  return (
    <div className="panel card">
      <h3>任务</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        完成任务获得奖励，提升修为境界
      </div>

      {activeQuests.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ok)' }}>进行中的任务</h4>
          <div className="list">
            {activeQuests.map((quest) => (
              <div key={quest.id} className="item">
                <div className="row">
                  <div>
                    <div className="itemTitle">{quest.name}</div>
                    <div className="itemSub">{quest.desc}</div>
                    <div className="itemSub">
                      进度：{Math.min(quest.progress, quest.target)}/{quest.target}
                      ({Math.round((Math.min(quest.progress, quest.target) / quest.target) * 100)}%)
                    </div>
                    <div className="itemSub">
                      奖励：{formatWan(quest.rewards.lingshi)}灵石
                      {quest.rewards.shengwang && ` + ${quest.rewards.shengwang}声望`}
                      {quest.rewards.xiuwei && ` + ${formatWan(quest.rewards.xiuwei)}修为`}
                    </div>
                  </div>
                  <button className="btn" disabled>进行中</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {completedQuests.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--gold)' }}>可领取的任务</h4>
          <div className="list">
            {completedQuests.map((quest) => (
              <div key={quest.id} className="item">
                <div className="row">
                  <div>
                    <div className="itemTitle">{quest.name}</div>
                    <div className="itemSub">{quest.desc}</div>
                    <div className="itemSub">
                      奖励：{formatWan(quest.rewards.lingshi)}灵石
                      {quest.rewards.shengwang && ` + ${quest.rewards.shengwang}声望`}
                      {quest.rewards.xiuwei && ` + ${formatWan(quest.rewards.xiuwei)}修为`}
                    </div>
                  </div>
                  <button
                    className="btn btnPrimary"
                    onClick={() => claimQuest(quest.id)}
                  >
                    领取
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--accent)' }}>可接取的任务</h4>
        <div className="list">
          {availableQuests.slice(0, 5).map((quest) => (
            <div key={quest.id} className="item">
              <div className="row">
                <div>
                  <div className="itemTitle">{quest.name}</div>
                  <div className="itemSub">{quest.desc}</div>
                  <div className="itemSub">
                    奖励：{formatWan(quest.rewards.lingshi)}灵石
                    {quest.rewards.shengwang && ` + ${quest.rewards.shengwang}声望`}
                    {quest.rewards.xiuwei && ` + ${formatWan(quest.rewards.xiuwei)}修为`}
                  </div>
                </div>
                <button
                  className="btn btnPrimary"
                  onClick={() => acceptQuest(quest.id)}
                >
                  接取
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Fate({ dispatch, state }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const [saveText, setSaveText] = useState('');

  const doExport = async () => {
    const text = exportSecureSaveString(state);
    setSaveText(text);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // 某些环境下剪贴板 API 不可用，忽略即可。
    }
  };

  const doImport = () => {
    if (!saveText.trim()) return;
    if (!confirm('导入会覆盖当前存档，确定继续吗？')) return;
    
    const importedState = importSecureSaveString(saveText);
    if (importedState) {
      dispatch({ type: 'IMPORT_SAVE', saveText: JSON.stringify(importedState) });
    } else {
      alert('存档导入失败：可能已损坏或被篡改');
    }
  };

  const exploreFairyRealm = (realmId: string) => {
    dispatch({ type: 'EXPLORE_FAIRY_REALM', realmId });
  };

  // 按难度分类洞天福地
  const realmsByDifficulty = state.dungeons.reduce((acc, realm) => {
    const difficulty = realm.difficulty || 'easy';
    if (!acc[difficulty]) acc[difficulty] = [];
    acc[difficulty].push(realm);
    return acc;
  }, {} as Record<string, typeof state.dungeons>);

  return (
    <div className="panel card">
      <h3>仙缘</h3>
      
      {/* 洞天福地 */}
      <div style={{ marginBottom: 20 }}>
        <h4 style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--gold)' }}>🌟 洞天福地</h4>
        <div className="muted" style={{ marginBottom: 10 }}>
          探索神秘洞天福地，获得绝世秘籍和神兵利器！
        </div>
        
        {Object.entries(realmsByDifficulty).map(([difficulty, realms]) => (
          <div key={difficulty} style={{ marginBottom: 16 }}>
            <h5 style={{ 
              margin: '0 0 8px', 
              fontSize: 12, 
              color: difficulty === 'nightmare' ? 'var(--danger)' : 
                     difficulty === 'hard' ? '#ff9800' : 
                     difficulty === 'normal' ? 'var(--ok)' : 'var(--accent)' 
            }}>
              {difficulty === 'nightmare' ? '噩梦' : 
               difficulty === 'hard' ? '困难' : 
               difficulty === 'normal' ? '普通' : '简单'}难度
            </h5>
            <div className="list">
              {realms.slice(0, 3).map((realm) => (
                <div key={realm.id} className="item">
                  <div className="row">
                    <div>
                      <div className="itemTitle">{realm.name}</div>
                      <div className="itemSub">{realm.desc}</div>
                      <div className="itemSub">
                        消耗: {realm.cost.yearsCultivated}修炼年
                        {realm.cost.lingshi && ` + ${realm.cost.lingshi}灵石`}
                      </div>
                      <div className="itemSub">
                        奖励: {realm.rewards.lingshi}灵石 + {realm.rewards.shengwang}声望
                        {realm.rewards.items && ` + 稀有物品`}
                      </div>
                    </div>
                    <button
                      className="btn btnPrimary"
                      onClick={() => exploreFairyRealm(realm.id)}
                      disabled={Boolean(!realm.unlocked || state.yearsCultivated < realm.cost.yearsCultivated || 
                               (realm.cost.lingshi && state.lingshi < realm.cost.lingshi))}
                    >
                      {!realm.unlocked ? '未解锁' : '探索'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 外出历练 */}
      <div className="item">
        <div className="itemTitle">外出历练</div>
        <div className="itemSub">有概率获得资源、材料或奇遇事件（简化版）。</div>
        <div style={{ marginTop: 10 }} className="row">
          <div className="muted">消耗：20 修炼年</div>
          <button className="btn btnPrimary" onClick={() => { playSimpleSound('success'); dispatch({ type: 'ADVENTURE' }); }}>
            出发
          </button>
        </div>
      </div>
      
      {/* 存档管理 */}
      <div className="item">
        <div className="itemTitle">存档管理</div>
        <div className="itemSub">目前自动存到浏览器本地，同时支持手动导入/导出（便于跨设备）。</div>
        <div className="itemSub">存档版本：{state.saveVersion}</div>
        <div style={{ marginTop: 10, display: 'flex', gap: 10 }}>
          <button className="btn btnPrimary" onClick={doExport}>
            导出（并尝试复制）
          </button>
          <button className="btn" onClick={doImport}>
            导入覆盖
          </button>
        </div>
        <textarea
          value={saveText}
          onChange={(e) => setSaveText(e.target.value)}
          placeholder="点击导出生成文本；或粘贴文本后点击导入覆盖。"
          style={{
            width: '100%',
            marginTop: 10,
            minHeight: 110,
            resize: 'vertical',
            borderRadius: 14,
            padding: 10,
            border: '1px solid rgba(255,255,255,0.14)',
            background: 'rgba(255,255,255,0.06)',
            color: 'rgba(238,242,255,0.92)'
          }}
        />
      </div>
    </div>
  );
}

function SecretManuals({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const learnSecretManual = (manualId: string) => {
    dispatch({ type: 'LEARN_SECRET_MANUAL', manualId });
  };

  const checkRequirements = (requirements: string[] | undefined) => {
    if (!requirements) return true;
    return requirements.every(req => true);
  };

  const manualsByCategory = state.secretManuals.reduce((acc, manual) => {
    if (!acc[manual.category]) acc[manual.category] = [];
    acc[manual.category].push(manual);
    return acc;
  }, {} as Record<string, typeof state.secretManuals>);

  return (
    <div className="panel card">
      <h3>秘籍</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        学习各种秘籍可以获得特殊能力和解锁新功能。
      </div>
      
      {Object.entries(manualsByCategory).map(([category, manuals]) => (
        <div key={category} style={{ marginBottom: 16 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--gold)' }}>
            {category === 'combat' ? '战斗秘籍' : 
             category === 'alchemy' ? '炼丹秘籍' : 
             category === 'refining' ? '炼器秘籍' : 
             category === 'formation' ? '阵法秘籍' : '修炼秘籍'}
          </h4>
          <div className="list">
            {manuals.map((manual) => (
              <div key={manual.id} className={'item quality-' + manual.rarity}>
                <div className="row">
                  <div>
                    <div className="itemTitle">
                      {manual.name}
                      <span style={{ 
                        marginLeft: 8, 
                        fontSize: 11, 
                        color: manual.rarity === 'legendary' ? 'var(--gold)' : 
                               manual.rarity === 'epic' ? '#b19cd9' : 
                               manual.rarity === 'rare' ? '#87ceeb' : 'var(--muted)' 
                      }}>
                        [{manual.rarity === 'legendary' ? '传说' : 
                          manual.rarity === 'epic' ? '史诗' : 
                          manual.rarity === 'rare' ? '稀有' : '普通'}]
                      </span>
                    </div>
                    <div className="itemSub">{manual.desc}</div>
                    <div className="itemSub">{manual.effect}</div>
                    {manual.requirements && (
                      <div className="itemSub">要求: {manual.requirements.join(', ')}</div>
                    )}
                  </div>
                  <button
                    className={'btn ' + (manual.learned ? '' : 'btnPrimary')}
                    onClick={() => learnSecretManual(manual.id)}
                    disabled={manual.learned}
                  >
                    {manual.learned ? '已学会' : '学习'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Pets({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const togglePet = (petId: string) => {
    dispatch({ type: 'TOGGLE_PET', petId });
  };

  return (
    <div className="panel card">
      <h3>宠物</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        宠物可以提供修炼加成和历练帮助。
      </div>
      <div className="list">
        {state.pets.length === 0 ? (
          <div className="item">
            <div className="itemTitle">没有宠物</div>
            <div className="itemSub">去历练时可能会遇到灵兽。</div>
          </div>
        ) : (
          state.pets.map((pet) => (
            <div key={pet.id} className={'item ' + (pet.active ? 'pet-active' : 'pet-resting')}>
              <div className="row">
                <div>
                  <div className="itemTitle">{pet.name}</div>
                  <div className="itemSub">{pet.desc}</div>
                  <div className="itemSub">
                    等级:{pet.level} | 进化:{pet.evolution} | 
                    效率+{Math.round(pet.bonus.efficiencyBonus * 100)}% |
                    历练+{Math.round(pet.bonus.adventureBonus * 100)}%
                  </div>
                  <div className="itemSub">技能: {pet.skills.map(skill => 
                    <span key={skill} className="skill-tag">{skill}</span>
                  )}</div>
                </div>
                <button
                  className={'btn ' + (pet.active ? 'btnDanger' : 'btnPrimary')}
                  onClick={() => togglePet(pet.id)}
                >
                  {pet.active ? '休息' : '激活'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function Equipment({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const equipItem = (equipmentId: string) => {
    dispatch({ type: 'EQUIP_ITEM', equipmentId });
  };

  const equipmentByType = state.equipment.reduce((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {} as Record<string, typeof state.equipment>);

  return (
    <div className="panel card">
      <h3>装备</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        装备可以提供各种属性加成，提升修炼效率。
      </div>
      
      {Object.entries(equipmentByType).map(([type, items]) => (
        <div key={type} style={{ marginBottom: 16 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--gold)' }}>
            {type === 'weapon' ? '武器' : 
             type === 'armor' ? '防具' : 
             type === 'accessory' ? '饰品' : 
             type === 'ring' ? '戒指' : '项链'}
          </h4>
          <div className="list">
            {items.map((item) => (
              <div key={item.id} className={'item ' + (item.equipped ? 'equipment-equipped' : '')}>
                <div className="row">
                  <div>
                    <div className="itemTitle">
                      {item.name} 
                      <span style={{ 
                        marginLeft: 8, 
                        fontSize: 11, 
                        color: item.quality === 'legendary' ? 'var(--gold)' : 
                               item.quality === 'epic' ? '#b19cd9' : 
                               item.quality === 'rare' ? '#87ceeb' : 'var(--muted)' 
                      }}>
                        [{item.quality === 'legendary' ? '传说' : 
                          item.quality === 'epic' ? '史诗' : 
                          item.quality === 'rare' ? '稀有' : '普通'}]
                      </span>
                    </div>
                    <div className="itemSub">{item.desc}</div>
                    <div className="itemSub">
                      等级:{item.level} | 
                      {item.stats.xiuweiBonus && ` 修为+${Math.round(item.stats.xiuweiBonus * 100)}%`}
                      {item.stats.efficiencyBonus && ` 效率+${Math.round(item.stats.efficiencyBonus * 100)}%`}
                    </div>
                  </div>
                  <button
                    className={'btn ' + (item.equipped ? '' : 'btnPrimary')}
                    onClick={() => equipItem(item.id)}
                    disabled={item.equipped}
                  >
                    {item.equipped ? '已装备' : '装备'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Activities({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const claimActivity = (activityId: string) => {
    dispatch({ type: 'CLAIM_ACTIVITY', activityId });
  };

  const now = Date.now();
  
  return (
    <div className="panel card">
      <h3>活动</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        参与限时活动获得特殊奖励。
      </div>
      <div className="list">
        {state.activities.length === 0 ? (
          <div className="item">
            <div className="itemTitle">暂无活动</div>
            <div className="itemSub">请关注后续活动通知。</div>
          </div>
        ) : (
          state.activities.filter(activity => 
            activity.type === 'daily' || 
            activity.type === 'weekly' || 
            (activity.type === 'limited' && activity.endTime > now)
          ).map((activity) => {
            const isExpired = activity.type === 'limited' && activity.endTime <= now;
            const timeLeft = activity.type === 'limited' ? 
              Math.max(0, Math.floor((activity.endTime - now) / (1000 * 60 * 60))) : 0;
            
            return (
              <div key={activity.id} className={'item ' + (activity.claimed ? 'activity-completed' : activity.completed ? 'activity-available' : isExpired ? 'activity-expired' : '')}>
                <div className="row">
                  <div>
                    <div className="itemTitle">
                      {activity.name}
                      <span style={{ 
                        marginLeft: 8, 
                        fontSize: 11, 
                        color: activity.type === 'limited' ? 'var(--danger)' : 'var(--accent)' 
                      }}>
                        [{activity.type === 'limited' ? '限时' : 
                          activity.type === 'daily' ? '每日' : '每周'}]
                      </span>
                    </div>
                    <div className="itemSub">{activity.desc}</div>
                    {activity.type === 'limited' && (
                      <div className={'itemSub ' + (timeLeft <= 2 ? 'countdown-urgent' : '')}>
                        剩余时间: {timeLeft}小时
                      </div>
                    )}
                    <div className="itemSub">
                      奖励: 
                      {activity.rewards.lingshi && ` ${activity.rewards.lingshi}灵石`}
                      {activity.rewards.shengwang && ` ${activity.rewards.shengwang}声望`}
                    </div>
                  </div>
                  <button
                    className={'btn ' + (activity.claimed ? '' : activity.completed ? 'btnPrimary' : '')}
                    onClick={() => claimActivity(activity.id)}
                    disabled={!activity.completed || activity.claimed || isExpired}
                  >
                    {activity.claimed ? '已领取' : 
                     !activity.completed ? '未完成' : 
                     isExpired ? '已过期' : '领取'}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function Challenges({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const currentChallenge = state.currentChallenge || 1;
  const maxUnlocked = state.maxUnlockedChallenge || 1;

  const startChallenge = (level: number) => {
    dispatch({ type: 'START_CHALLENGE', level });
  };

  const generateChallengeDescription = (level: number) => {
    const difficulty = Math.ceil(level / 1000);
    return `第${level}关 - ${['简单', '普通', '困难', '困难', '极限', '地狱', '绝望', '不可能'][Math.min(difficulty - 1, 7)]}难度`;
  };

  const getChallengeReward = (level: number) => {
    const baseReward = 100 + level * 10;
    const difficultyMultiplier = Math.ceil(level / 1000);
    return {
      lingshi: baseReward * difficultyMultiplier,
      shengwang: Math.floor(baseReward * difficultyMultiplier / 2),
      challengePoints: level
    };
  };

  return (
    <div className="panel card">
      <h3>闯关系统</h3>
      <div className="muted" style={{ marginBottom: 10 }}>
        挑战5000关，最终登顶获得顶级装备！
      </div>
      
      <div className="item" style={{ background: 'rgba(255,215,0,0.1)' }}>
        <div className="itemTitle">当前挑战：第{currentChallenge}关</div>
        <div className="itemSub">{generateChallengeDescription(currentChallenge)}</div>
        <div className="itemSub">
          奖励：{formatWan(getChallengeReward(currentChallenge).lingshi)}灵石 
          + {getChallengeReward(currentChallenge).shengwang}声望
        </div>
        <button 
          className="btn btnPrimary" 
          onClick={() => startChallenge(currentChallenge)}
        >
          开始挑战
        </button>
      </div>

      <div style={{ marginBottom: 16 }}>
        <h4 style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--gold)' }}>
          关卡列表（已解锁：{maxUnlocked}/5000）
        </h4>
        
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, color: 'var(--muted)' }}>
            快速跳转到关卡：
          </label>
          <input
            type="number"
            min="1"
            max={maxUnlocked}
            defaultValue={currentChallenge}
            style={{
              width: 100,
              padding: 4,
              margin: '0 8px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.1)',
              color: 'var(--text)'
            }}
            onChange={() => {
              // Handle input change if needed
            }}
          />
          <button 
            className="btn"
            onClick={() => {
              const input = document.querySelector('input[type="number"]') as HTMLInputElement;
              const level = Math.min(Math.max(1, parseInt(input?.value || '1')), maxUnlocked);
              dispatch({ type: 'JUMP_TO_CHALLENGE', level });
            }}
          >
            跳转
          </button>
        </div>
      </div>
    </div>
  );
}

function Sects({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const [showJoinConfirm, setShowJoinConfirm] = useState(false);
  const [selectedSect, setSelectedSect] = useState<string>('');

  const joinSect = (sectId: string) => {
    const sect = state.sects.find(s => s.id === sectId);
    if (!sect) return;
    
    if (state.currentSect) {
      alert('你已经加入门派，需要先退出当前门派才能加入新门派');
      return;
    }
    
    if (state.lingshi < sect.entryCost) {
      alert(`灵石不足，需要${formatWan(sect.entryCost)}灵石`);
      return;
    }
    
    setSelectedSect(sectId);
    setShowJoinConfirm(true);
  };

  const confirmJoinSect = () => {
    dispatch({ type: 'JOIN_SECT', sectId: selectedSect });
    setShowJoinConfirm(false);
  };

  const upgradeSectLevel = () => {
    dispatch({ type: 'UPGRADE_SECT_LEVEL' });
  };

  const currentSect = state.currentSect ? state.sects.find(s => s.id === state.currentSect) : null;

  const availableSects = state.sects.filter(sect => {
    if (sect.type === 'hidden' && !sect.unlocked) return false;
    return state.realmIndex >= sect.minRealmIndex && 
           (!sect.maxRealmIndex || state.realmIndex <= sect.maxRealmIndex);
  });

  const sectsByStar = availableSects.reduce((acc, sect) => {
    if (!acc[sect.starLevel]) acc[sect.starLevel] = [];
    acc[sect.starLevel].push(sect);
    return acc;
  }, {} as Record<number, typeof state.sects>);

  return (
    <div className="panel card">
      <h3>门派</h3>
      
      {currentSect && (
        <div className="item" style={{ background: 'rgba(34, 197, 94, 0.1)' }}>
          <div className="itemTitle">当前门派：{currentSect.name}</div>
          <div className="itemSub">
            等级:{currentSect.level} | 贡献:{formatWan(currentSect.contribution)}
            {currentSect.type === 'hidden' && ' | 【隐藏门派】'}
          </div>
          <div className="itemSub">
            {currentSect.benefits.efficiencyBonus && ` 修炼+${Math.round(currentSect.benefits.efficiencyBonus * 100)}%`}
            {currentSect.benefits.breakthroughBonus && ` 突破+${Math.round(currentSect.benefits.breakthroughBonus * 100)}%`}
            {currentSect.benefits.adventureBonus && ` 历练+${Math.round(currentSect.benefits.adventureBonus * 100)}%`}
            {currentSect.benefits.alchemyBonus && ` 炼丹+${Math.round(currentSect.benefits.alchemyBonus * 100)}%`}
          </div>
          {currentSect.secretManuals.length > 0 && (
            <div className="itemSub">秘籍：{currentSect.secretManuals.length}部</div>
          )}
          <button 
            className="btn btnPrimary" 
            onClick={upgradeSectLevel}
          >
            升级门派
          </button>
        </div>
      )}

      {[5, 4, 3, 2, 1].map(star => (
        <div key={star} style={{ marginBottom: 16 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 13, color: star >= 4 ? 'var(--gold)' : star >= 3 ? '#9333ea' : 'var(--accent)' }}>
            {star}星门派
          </h4>
          <div className="list">
            {sectsByStar[star]?.map((sect) => (
              <div 
                key={sect.id} 
                className={'item ' + (sect.joined ? 'sect-joined' : sect.type === 'hidden' ? 'sect-hidden' : '')}
              >
                <div className="row">
                  <div>
                    <div className="itemTitle">
                      {sect.name}
                      {sect.type === 'hidden' && <span style={{ marginLeft: 8, color: '#dc2626' }}>【隐藏】</span>}
                    </div>
                    <div className="itemSub">{sect.desc}</div>
                    <div className="itemSub">
                      星级:{sect.starLevel} | 
                      入门费:{formatWan(sect.entryCost)}灵石 | 
                      要求:{getRealmName(sect.minRealmIndex)}
                    </div>
                    <div className="itemSub">
                      {sect.benefits.efficiencyBonus && ` 修炼+${Math.round(sect.benefits.efficiencyBonus * 100)}%`}
                      {sect.benefits.breakthroughBonus && ` 突破+${Math.round(sect.benefits.breakthroughBonus * 100)}%`}
                      {sect.benefits.adventureBonus && ` 历练+${Math.round(sect.benefits.adventureBonus * 100)}%`}
                      {sect.benefits.alchemyBonus && ` 炼丹+${Math.round(sect.benefits.alchemyBonus * 100)}%`}
                    </div>
                    {sect.secretManuals.length > 0 && (
                      <div className="itemSub">秘籍：{sect.secretManuals.length}部</div>
                    )}
                  </div>
                  {!sect.joined && (
                    <button
                      className="btn btnPrimary" 
                      onClick={() => joinSect(sect.id)}
                      disabled={state.currentSect !== undefined || state.lingshi < sect.entryCost}
                    >
                      加入
                    </button>
                  )}
                </div>
              </div>
            )) || (
              <div className="item">
                <div className="itemSub">暂无{star}星门派可加入</div>
              </div>
            )}
          </div>
        </div>
      ))}

      {showJoinConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>确认加入门派</h3>
            <p>确定要加入这个门派吗？需要消耗{formatWan(state.sects.find(s => s.id === selectedSect)?.entryCost || 0)}灵石。</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
              <button className="btn" onClick={() => setShowJoinConfirm(false)}>取消</button>
              <button className="btn btnPrimary" onClick={confirmJoinSect}>确定</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Settings({ state, dispatch }: { state: GameState; dispatch: React.Dispatch<GameAction> }) {
  const [showGmPanel, setShowGmPanel] = useState(false);
  const [gmCodeInput, setGmCodeInput] = useState('');
  const [gmAuthenticated, setGmAuthenticated] = useState(false);

  const verifyGmCode = () => {
    if (gmCodeInput === 'lw2b') {
      setGmAuthenticated(true);
      setShowGmPanel(true);
      alert('GM验证成功！');
    } else {
      alert('GM码错误！');
    }
    setGmCodeInput('');
  };

  return (
    <div className="panel card">
      <h3>设置</h3>
      
      <div className="item">
        <div className="itemTitle">存档管理</div>
        <div className="itemSub">当前存档版本：{state.saveVersion}</div>
        <div className="muted">游戏每30秒自动保存到浏览器本地存储</div>
      </div>

      <div className="item">
        <div className="itemTitle">界面说明</div>
        <div className="itemSub">打坐人物占位符：全屏宽度 x 高度</div>
        <div className="itemSub">可替换为自定义图片或动画（GIF/PNG）</div>
        <div className="muted">请准备合适的图片文件</div>
      </div>

      <div className="item">
        <div className="itemTitle">开发者工具</div>
        {gmAuthenticated ? (
          <div className="row">
            <div className="muted">GM面板（已认证）</div>
            <button 
              className="btn" 
              onClick={() => setShowGmPanel(!showGmPanel)}
            >
              {showGmPanel ? '隐藏' : '显示'}
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 }}>
            <input
              type="password"
              value={gmCodeInput}
              onChange={(e) => setGmCodeInput(e.target.value)}
              placeholder="输入GM码"
              style={{
                flex: 1,
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: 'var(--text)'
              }}
            />
            <button 
              className="btn btnPrimary" 
              onClick={verifyGmCode}
            >
              验证
            </button>
          </div>
        )}
      </div>

      {showGmPanel && gmAuthenticated && (
        <div className="item" style={{ background: 'rgba(239, 68, 68, 0.1)' }}>
          <div className="itemTitle">GM工具</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button 
              className="btn btnPrimary"
              onClick={() => dispatch({ type: 'GM_ADD_RESOURCE', resource: 'lingshi', amount: 100000 })}
            >
              +10万灵石
            </button>
            <button 
              className="btn btnPrimary"
              onClick={() => dispatch({ type: 'GM_ADD_RESOURCE', resource: 'shengwang', amount: 10000 })}
            >
              +1万声望
            </button>
            <button 
              className="btn btnPrimary"
              onClick={() => dispatch({ type: 'GM_ADD_RESOURCE', resource: 'xiuwei', amount: 1000000 })}
            >
              +100万修为
            </button>
            <button 
              className="btn btnPrimary"
              onClick={() => dispatch({ type: 'GM_ADD_RESOURCE', resource: 'yearsCultivated', amount: 100 })}
            >
              +100修炼年
            </button>
            <button 
              className="btn btnPrimary"
              onClick={() => dispatch({ type: 'GM_UNLOCK_ALL_ACHIEVEMENTS' })}
            >
              解锁所有成就
            </button>
            <button 
              className="btn btnPrimary"
              onClick={() => dispatch({ type: 'GM_COMPLETE_ALL_QUESTS' })}
            >
              完成所有任务
            </button>
            <button 
              className="btn btnPrimary"
              onClick={() => dispatch({ type: 'GM_UNLOCK_ALL_SYSTEMS' })}
            >
              解锁所有系统
            </button>
            <button 
              className="btn btnPrimary"
              onClick={() => dispatch({ type: 'GM_MAX_LEVEL' })}
            >
              满级突破
            </button>
          </div>
        </div>
      )}

      <div className="item">
        <div className="itemTitle">音效控制</div>
        <SimpleAudioControls />
      </div>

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
          <button 
            className="btn"
            onClick={() => alert('按钮颜色和透明度设置功能开发中...')}
          >
            按钮样式设置
          </button>
        </div>
      </div>
    </div>
  );
}

export function App() {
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
  const countdown = 0; // 简化版本，突破无时间限制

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
        {tab === '修炼' && <CultivationTab state={state} dispatch={dispatch} countdown={countdown} pct={pct} />}
        {tab === '储物' && <InventoryTab state={state} dispatch={dispatch} />}
        {tab === '灵根' && <SpiritualRoots state={state} dispatch={dispatch} />}
        {tab === '功法' && <CultivationMethods state={state} dispatch={dispatch} />}
        {tab === '洞府' && <CaveDwellingSystem state={state} dispatch={dispatch} />}
        {tab === '仙缘' && <Fate state={state} dispatch={dispatch} />}
        {tab === '丹药' && <PillsSystem state={state} dispatch={dispatch} />}
        {tab === '装备' && <Equipment state={state} dispatch={dispatch} />}
        {tab === '宠物' && <Pets state={state} dispatch={dispatch} />}
        {tab === '秘籍' && <SecretManuals state={state} dispatch={dispatch} />}
        {tab === '历练' && <AdventuresSystem state={state} dispatch={dispatch} />}
        {tab === '活动' && <Activities state={state} dispatch={dispatch} />}
        {tab === '门派' && <Sects state={state} dispatch={dispatch} />}
        {tab === '成就' && <AchievementsSystem state={state} dispatch={dispatch} />}
        {tab === '任务' && <QuestsSystem state={state} dispatch={dispatch} />}
        {tab === '闯关' && <Challenges state={state} dispatch={dispatch} />}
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