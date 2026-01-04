import React, { useState } from 'react'
import Keypad from './keypad'
import './App.css'

export default function App() {

     let  [input,setinput]=useState()
 function handleClick(value){
        setinput (input+value)
 }


 function handleoperator()
 {
    let outputvalue =eval(input)
    setinput(outputvalue)
 }
 

     
 function handleClear()
 {
  setinput("");
 }

  

 

   
 


  return (
    <div className='container'>
      <h1>Calcualtor App using react</h1>

      <div className='calculator'>
        <input type='text' value={input}className='output'></input>
        <Keypad handleClick={handleClick} handleClear={handleClear} handleoperator={handleoperator}></Keypad>
      </div>
    </div>
  )
}
