import React from 'react'
import "./App.css"
import Counter from './feature/counter/Counter'
import CounterControl from './componants/counterControl'
import CounterDisplay from './componants/counterDisplay'
import AuthControl from './componants/AuthControl'
import UserComponants from './componants/UserComponants'

const App = () => {
  return (
    <div>
      <h1>Wellcome to reducx App</h1>
  

     <CounterDisplay/>
     <CounterControl/>

     <AuthControl/>

     <UserComponants/>

    </div>
  )
}

export default App


