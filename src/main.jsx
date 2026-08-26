import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

if (import.meta.env.PROD) {
  const hook = window.__REACT_DEVTOOLS_GLOBAL_HOOK__
  if (hook) {
    hook.inject = () => {}
    hook.on = () => {}
    hook.supportsFiber = false
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
