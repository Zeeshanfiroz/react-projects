import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState()

  return (
   <div className="w-full h-screen flex items-center justify-center duration-200"
    style={{ backgroundColor: color }}
   >
    <div className='fixed flex flex-wrap items-center justify-center p-4 bottom-12 inset-x-0 '>
      <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white p-3 rounded-2xl'>
    <button onClick={()=> setColor("red")}
    className='outline-none px-8 py-3 rounded-full text-white shadow-sm '
      style={{ backgroundColor: "red"}}
    >red</button>
    <button onClick={()=> setColor("green")}
    className='outline-none px-8 py-3 rounded-full text-white shadow-sm '
      style={{ backgroundColor: "green"}}
    >green</button>
    <button onClick={()=> setColor("blue")}
    className='outline-none px-8 py-3 rounded-full text-white shadow-sm '
      style={{ backgroundColor: "blue"}}
    >blue</button>
      </div>
    </div>
   </div>

  )
}

export default App
