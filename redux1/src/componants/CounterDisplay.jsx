


import React from 'react'

import { useSelector} from "react-redux"



const  CounterDisplay= () =>{ 

  
const count = useSelector((state)=>
  state.counter.count

  
)
  return (
    <div>
      <h1>Share state</h1>
      <h2>count:{count}</h2>
      
      
    </div>
  )
}

export default CounterDisplay