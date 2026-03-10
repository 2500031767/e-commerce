import { useState } from 'react'
import './App.css'

function App() {
  const [message, setmessage] = useState('this is text')
  return (
    <div>
   <h3>message: {message}</h3>
    <button onClick={() => setmessage('changed text')}> change message </button>
      </div>
 )
}

export default App