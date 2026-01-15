import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='div'>
      <h1>Count SPA</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount((count) => count + 1)}> +1 </button>
      <button onClick={() => setCount((count) => count - 1)}> -1 </button>
      </div>
    </>
  )
}

export default App