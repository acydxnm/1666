import React from 'react';

export default function FinalTest() {
  return (
    <div style={{ 
      padding: '40px', 
      color: 'white', 
      background: 'linear-gradient(135deg, #000511, #0a0f1f)',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#60a5fa', textAlign: 'center' }}>修真放置游戏</h1>
      <div style={{ 
        maxWidth: '800px', 
        margin: '40px auto', 
        background: 'rgba(255,255,255,0.05)',
        padding: '30px',
        borderRadius: '16px',
        textAlign: 'center'
      }}>
        <h2>游戏加载成功！</h2>
        <p>如果您能看到这个页面，说明基础功能正常工作</p>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginTop: '30px'
        }}>
          <div style={{ 
            background: 'rgba(96,165,250,0.1)',
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid rgba(96,165,250,0.3)'
          }}>
            <h3>修炼系统</h3>
            <p>实时修为增长</p>
          </div>
          <div style={{ 
            background: 'rgba(251,191,36,0.1)',
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid rgba(251,191,36,0.3)'
          }}>
            <h3>灵根系统</h3>
            <p>24种灵根类型</p>
          </div>
          <div style={{ 
            background: 'rgba(168,85,247,0.1)',
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid rgba(168,85,247,0.3)'
          }}>
            <h3>功法系统</h3>
            <p>24种功法</p>
          </div>
          <div style={{ 
            background: 'rgba(52,211,153,0.1)',
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid rgba(52,211,153,0.3)'
          }}>
            <h3>修仙日志</h3>
            <p>实时记录</p>
          </div>
        </div>
        <button 
          onClick={() => alert('点击功能正常！')}
          style={{ 
            marginTop: '30px',
            padding: '12px 24px',
            background: '#60a5fa',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          测试点击
        </button>
      </div>
    </div>
  );
}