import { useCallback, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState(() => {
    let pass = ""
    const str = "AJHBFEFEAEF"
    for (let i = 1; i <= 8; i++) {
      pass += str.charAt(Math.floor(Math.random() * str.length))
    }
    return pass
  })
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback((newLength = length, newNumberAllowed = numberAllowed, newCharAllowed = charAllowed) => {
    let pass = ""
    let str = "AJHBFEFEAEF"
    if (newNumberAllowed)
      str += "0123456789"
    if (newCharAllowed)
      str += "!@#$%^&*()_+"

    for (let i = 1; i <= newLength; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  const copyPassword = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])

    return (
    <div className= 'w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800'>
      <h1 className="text-4xl text-center text-white ">
      passwordGenerator
      </h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
        ref={passwordRef}
        type="text"
        value={password}
        className='outline-none w-full py-1 px-3 bg-white'
        placeholder="password"
        readOnly
        />
        <button
        onClick={copyPassword}
        className='outline-none bg-blue-700 text-white
         px-3 py-0.5 shrink-0'>copy</button>
      </div>
      <div className="flex text-sm gap-x-2">
        <div className= "flex item-center gap-x-1">
          <input
          type="range"
          min={6}
          max={100}
          value={length}
          className="cursor-pointer"
          onChange={(e) => {
            const newLength = Number(e.target.value)
            setLength(newLength)
            passwordGenerator(newLength, numberAllowed, charAllowed)
          }}
          />
          <label>Length: {length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={(e) => {
              const allowed = e.target.checked
              setNumberAllowed(allowed)
              passwordGenerator(length, allowed, charAllowed)
            }}
          />
          <label>Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={(e) => {
              const allowed = e.target.checked
              setCharAllowed(allowed)
              passwordGenerator(length, numberAllowed, allowed)
            }}
          />
          <label>Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App
