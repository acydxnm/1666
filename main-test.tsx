import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles.css'

function TestApp() {
  return (
    <div className="app" style={{ padding: '20px', color: 'white' }}>
      <h1>修真放置游戏测试</h1>
      <p>如果您看到这个消息，说明基础配置正常。</p>
      <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>
        <p>当前时间: {new Date().toLocaleTimeString()}</p>
        <p>React组件正常渲染</p>
      </div>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root')!)
root.render(<TestApp />)