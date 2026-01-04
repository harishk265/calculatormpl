import React from 'react'
import './App.css'

export default function Keypad({handleClick,handleClear,handleoperator}) {
  return (
    <div className='keypad'>
        <div className='row'>
         <button onClick={
            ()=>{
                handleClick("7")
            }
         } className='digit'>7</button>




         <button onClick={
            ()=>{
                handleClick("8")
            }
         } className='digit'>8</button>



         <button onClick={
            ()=>{
                handleClick("9")
            }
        } className='digit'>9</button>



         <button onClick={
            ()=>{
                handleClick("/")
            }
        } className='operator'>/</button>
        </div>



        <div className='row'>
         <button onClick={
            ()=>{
                handleClick(4)
            }
        }className='digit'>4</button>



         <button onClick={
            ()=>{
                handleClick(5)
            }
        }className='digit'>5</button>



         <button onClick={
            ()=>{
                handleClick("6")
            }
        } className='digit'>6</button>



         <button className='operator' onClick={
            ()=>{
                handleClick("*")
            }
        }>*</button>

        </div>

        <div className='row'>
         <button onClick={
            ()=>{
                handleClick("1")
            }
        }className='digit'>1</button>



         <button onClick={
            ()=>{
                handleClick("2")
            }
         } className='digit'>2</button>



         <button onClick={
            ()=>{
                handleClick("3")
            }
        }className='digit'>3</button>



         <button  onClick={
            ()=>{
                handleClick("-")
            }
        } className='operator'>-</button>
        </div>

        <div className='row'>
         <button className='digit'onClick={
            ()=>{
                handleClick("0")
            }
        } >0</button>


         <button className='funckey'onClick={
            ()=>{
                handleoperator()
            }
        }  >=</button>


         <button onClick={
            ()=>{
                handleClear()
            }
        } className='funckey'>c</button>


         <button className='operator' onClick={
            ()=>{
                handleClick("+")
            }
        }>+</button>
        </div>


    </div>
  )
}
