import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from "./Header"
import GreetingCard from './GreetingCard'
import Footer from './Footer'

function App() {
  const [count, setCount] = useState(10)

  return (
    <>
          <Header />
        <GreetingCard>
          <h4>you r learning</h4>
          </GreetingCard >
        <Footer />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="My Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>This is my first React app</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count - 10)}>
          count is {count}
          <p> Double count: {count *2}</p>
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
