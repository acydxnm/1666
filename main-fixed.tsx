import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import './styles.css'

// 简单的游戏状态
interface GameState {
  playerName: string;
  xiuwei: number;
  realm: number;
}

const defaultState: GameState = {
  playerName: '修真者',
  xiuwei: 0,
  realm: 0
};

function formatNumber(n: number) {
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 }).format(Math.floor(n));
}

function getRealmName(realmIndex: number) {
  const realms = ['炼气期', '筑基期', '金丹期', '元婴期', '化神期', '炼虚期', '合体期', '大乘期', '渡劫期', '真仙期'];
  return realms[realmIndex] || '未知境界';
}

function CultivationApp() {
  const [state, setState] = useState(defaultState);
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
      setState(prev => ({
        ...prev,
        xiuwei: prev.xiuwei + Math.floor(Math.random() * 10) + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const level = Math.floor(state.xiuwei / 1000) + 1;

  return (
    <div className="app">
      {/* 顶部状态栏 */}
      <div className="header">
        <div className="header-left">
          <div className="player-name-section">
            <button className="nameEditBtn">
              {state.playerName}
            </button>
          </div>
        </div>
        
        <div className="header-center">
          <div className="timer">{new Date(currentTime).toLocaleTimeString()}</div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="mainContent">
        <div className="panel">
          <h2>修炼系统</h2>
          <div className="status-grid">
            <div className="status-item">
              <div className="status-label">境界</div>
              <div className="status-value">{getRealmName(state.realm)}</div>
            </div>
            <div className="status-item">
              <div className="status-label">等级</div>
              <div className="status-value">{level}</div>
            </div>
            <div className="status-item">
              <div className="status-label">修为</div>
              <div className="status-value">{formatNumber(state.xiuwei)}</div>
            </div>
            <div className="status-item">
              <div className="status-label">灵气</div>
              <div className="status-value">{formatNumber(state.xiuwei * 2)}</div>
            </div>
          </div>
          
          <div className="action-buttons">
            <button className="btn btnPrimary">
              打坐修炼
            </button>
            <button className="btn">
              突破境界
            </button>
          </div>
        </div>
      </div>

      {/* 底部标签栏 */}
      <div className="tabs">
        {['修炼', '储物', '灵根', '功法', '洞府', '设置'].map((tab) => (
          <button key={tab} className="tab">
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root')!)
root.render(<CultivationApp />)