import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <div className="card">
          <h1>My React To-do</h1>
          <button onClick={() => setCount((count) => count + 1)}>count is {count}</button>
        </div>
      </main>
    </>
  )
}

export default App
