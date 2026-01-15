import React from 'react'
import ReactDOM from 'react-dom/client'
import { TestApp } from './test-app.tsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TestApp />
  </React.StrictMode>,
)