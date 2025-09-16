import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='bg-green-400 p-4 text-black rounded-xl'>check tailwind</div>
      <Card username="zeeshan" btnText="open"/>
    </>
  )
}

export default App
