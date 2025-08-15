import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Card from './components/Card'
import Contact from './components/Contact'
import Form from './components/Form'
import Map from './components/Map'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Card/>
    <Contact/>
    <Form/>
    <Map/>
    </>
  )
}

export default App
