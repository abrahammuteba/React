import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [bgColor, setBgColor] = useState('#ffffff') // couleur de fond initiale

  // Fonction pour changer la couleur aléatoirement
  const changeBackground = () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16)
    setBgColor(randomColor)
  }

  return (
    <div style={{ backgroundColor: bgColor, minHeight: '100vh', transition: 'background 0.5s' }}>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React</h1>

      <div className="card">
        <button onClick={() => setCount(count + 1)}>
          count is {count}
        </button>

        {/* ✅ Nouveau bouton ici */}
        <button onClick={changeBackground} style={{ marginLeft: '10px' }}>
          Changer le fond 🎨
        </button>

        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  )
}

export default App
