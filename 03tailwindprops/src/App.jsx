import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    username: "rashi",
    age: 21
  }


  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-b-xl mb-4'
      >Tailwind Test</h1>
      <Card username="chaiaurcode" btnText='click Me' />
      <Card username="Rashi"/>
    </>
  )
}

export default App
