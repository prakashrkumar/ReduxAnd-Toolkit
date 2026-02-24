
import React from 'react'

import {useSelector, useDispatch} from "react-redux"
import { decrement, increment, reset } from './counterSlice';

const  Counter= () =>{ 
  const dispatch= useDispatch();
const count = useSelector((state)=>
  state.counter.count

  
)
  return (
    <div>
      
      <h2>count:{count}</h2>
      <button onClick={()=>dispatch(increment())}>increment</button>
      <button onClick={()=>dispatch(decrement())}>decrement</button>
       <button onClick={()=>dispatch(reset())}>reset</button>
      
    </div>
  )
}

export default Counter