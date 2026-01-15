import React, { useState } from 'react';

type TabKey = '修炼' | '设置';

function SimpleApp() {
  const [tab, setTab] = useState<TabKey>('修炼');

  return (
    <div style={{ padding: '20px', color: 'white', background: '#000511', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1>修真放置游戏</h1>
        <p>简化版本测试</p>
      </div>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button 
          onClick={() => setTab('修炼')}
          style={{ 
            padding: '10px 20px', 
            background: tab === '修炼' ? '#60a5fa' : '#333', 
            border: 'none', 
            borderRadius: '4px',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          修炼
        </button>
        <button 
          onClick={() => setTab('设置')}
          style={{ 
            padding: '10px 20px', 
            background: tab === '设置' ? '#60a5fa' : '#333', 
            border: 'none', 
            borderRadius: '4px',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          设置
        </button>
      </div>
      
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        {tab === '修炼' && <div>修炼界面</div>}
        {tab === '设置' && <div>设置界面</div>}
      </div>
    </div>
  );
}

export default SimpleApp;