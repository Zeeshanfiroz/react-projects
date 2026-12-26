import { useState,useCallback, useEffect, useRef  } from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numAl, setNumAl] = useState(false)
  const [charAl, setCharAl] = useState(false)
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(()=>{
    let pass = ""
      
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
     if (numAl) str += "0123456789"
     if (charAl) str += "`~!@#$%^&*()_-+={}[]/><"
    for (let i = 1 ; i <= length; i++) {
      const byte = new Uint8Array(1)
      do {
        crypto.getRandomValues(byte)
      } while (byte[0] >= 256 - (256 % str.length))
      const char = byte[0] % str.length
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, numAl, charAl, setPassword] )

  const copyPassword = useCallback(()=> {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,100);
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{
    passwordGenerator()
  }, [length, numAl , charAl, setPassword])
  return (
   <><div className="hero">
   <div>
    <h1>Password Generator</h1>
    <input 
    className='text-field'
    type="text"
    value={password}
    placeholder='password'
    readOnly
    ref={passwordRef}
    />
    <button
    onClick={copyPassword}
    className='copy'
    >
      copy
    </button>
   </div>
   <div className="dependency">
    <div>
      <input type="range"
      min={6}
      max={100}
      value={length}
      onChange={(e)=> {setLength(e.target.value)}}
       />
       <label >length: {length}</label>
    </div>
    <input 
    type="checkbox"
    defaultChecked={numAl}
    id='numInput'
    onChange={()=>{setNumAl((prev)=> !prev);
    }}
    />
    <label htmlFor="numInput">numbers</label>
     <input 
    type="checkbox"
    defaultChecked={charAl}
    id='charInput'
    onChange={()=>{setCharAl((prev)=> !prev);
    }}
    />
    <label htmlFor="charInput">character</label>
   </div>
   </div>
   </>
  )
}

export default App
