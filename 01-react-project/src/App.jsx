import { useState } from 'react'
import './App.css'

function App() {
  // let counter = 15 

  let [counter , setCounter] = useState(15) //hooks:- syntax of variable in react
  const addValue = () =>{
    if(counter >= 20 ) return;
    setCounter(counter + 1)
  }

  const removeValue = ()=> {
    if(counter <= 0 ) return;
    setCounter(counter = counter - 1)
  }

  return (
    <>
     <h1>react with zeeshan</h1>
     <h2>counter value : {counter}</h2>
     <button
      onClick={addValue}
      >add value</button><br/>
     <button
     onClick={removeValue}
     >remove value</button>
    
    </>
  )
}

export default App
