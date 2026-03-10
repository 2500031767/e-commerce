import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [message , setmessage] = useState("this is text")

  return (
    <div className="App">
      <h1>{message}</h1>
      <button onClick={() => setmessage("this is new text")}>change text</button>
    </div>
       
  )
}

export default App
