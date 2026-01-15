import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [mode, setMode] = useState('light')

  useEffect(() => {
    document.documentElement.dataset.theme = mode
  }, [mode])

  const switchMode = () => {
    setMode(current =>
      current === 'light' ? 'dark' : 'light'
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Theme Switcher</h1>
        <button className="theme-toggle" onClick={switchMode}>
          {mode === 'light' ? 'Dark' : 'Light'}
        </button>
      </header>

      <main className="content">
        <p className="current">Current: {mode}</p>
      </main>
    </div>
  )
}

export default App
