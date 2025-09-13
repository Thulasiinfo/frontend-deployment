import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserInfoForm from './datacollection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
    <button
  style={{
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', // similar to shadow-md
    padding: '8px 16px',                       // optional padding
    border: 'none',                            // optional border reset
    borderRadius: '4px',                       // optional rounding
    backgroundColor: 'pink',                   // optional bg color
    cursor: 'pointer'                          // hand cursor
  }}
>
  <b>New Prediction</b>
</button>
<UserInfoForm />

      
    </>
  )
}

export default App
