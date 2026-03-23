import { useState } from 'react'
import './App.css'
import Auth from './Pages/auth/auth'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Auth />
    </>
  )
}

export default App
