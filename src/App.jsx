import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('daysStudied')
    return savedCount !== null ? parseInt(savedCount, 10) : 0
  })

  useEffect(() => {
    localStorage.setItem('daysStudied', count)
  }, [count])

  const increment = () => {
    setCount(prev => prev + 1)
  }

  const decrement = () => {
    setCount(prev => (prev > 0 ? prev - 1 : 0))
  }

  const reset = () => {
    if (confirm('Tem certeza que deseja zerar o contador?')) {
      setCount(0)
    }
  }

  return (
    <div className="app-container">
      <h2 className="title">Dias de estudo</h2>
      
      <div className="counter-display" key={count}>
        {count}
      </div>

      <div className="buttons-container">
        <button 
          className="btn btn-minus" 
          onClick={decrement}
          aria-label="Diminuir"
        >
          -
        </button>
        <button 
          className="btn btn-plus" 
          onClick={increment}
          aria-label="Aumentar"
        >
          +
        </button>
      </div>

      <button className="reset-btn" onClick={reset}>
        Reiniciar contador
      </button>
    </div>
  )
}

export default App
