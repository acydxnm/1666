import React, { useState } from 'react';

export default function SimpleTest() {
  const [count, setCount] = useState(0);
  
  return (
    <div style={{ padding: '20px', color: 'white', background: '#000' }}>
      <h1>修真放置游戏 - 测试版</h1>
      <p>如果能看到这个页面，说明基本功能正常</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ 
          padding: '10px 20px', 
          background: '#60a5fa', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        点击测试 ({count})
      </button>
    </div>
  );
}