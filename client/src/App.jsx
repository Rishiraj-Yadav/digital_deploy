import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [message,setMessage]=useState("")

const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:4000/api/message"
    : "http://68.183.91.248:4000/api/message";



 useEffect(()=>{
    fetch(API_URL)
    .then((res)=>res.json())
    .then((data)=>setMessage(data.message))
  },[]) 

  return (
    <>
   
      <h1>Welcome to the frontend </h1>
      <h3>data:  {message}</h3>
    
    </>
  )
}

export default App
