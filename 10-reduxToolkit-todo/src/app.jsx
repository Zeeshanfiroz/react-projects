import { useState } from 'react' // ✅ Correct import for React
import viteLogo from '/vite.svg'
import './app.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos' // ✅ You forgot to import this

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Learn about Redux Toolkit</h1>
      <AddTodo />
      <Todos />
    </>
  )
}

