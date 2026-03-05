import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter]= useState(0)
  let [error, stateError]= useState("")

const addValue= ()=>{
  if(counter>=20){
    stateError("Error!Cannot increase further")
    return;
  }
    setCounter(counter+1)
    stateError("")
}

const removeValue=()=>{
  if(counter<=0){
    stateError("Error! Cannot reduce further")
    return;
  }
  setCounter(counter-1)
  stateError("")  
}

  return (
    <>
     <h1>Learning React from scratch</h1>
     <h2>Counter Value: {counter}</h2>

    <p>{error}</p>

     <button onClick={addValue}>Increase value{counter}</button>
     <br></br>
     <button onClick={removeValue}>Decrease value{counter}</button>
     <p>Footer: {counter}</p>

    </>
  )
}

export default App
