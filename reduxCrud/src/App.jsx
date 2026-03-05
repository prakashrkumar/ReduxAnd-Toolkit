import React from 'react'
import "./App.css"
import NotesList from './componants/NotesList'
import NoteForm from './componants/NoteForm'
import EditNote from './componants/EditNote'
const exampleNote={id:1,title:"title",content:"content"}
const App = () => {
  return (
    <div>
      <h1>Lat leacture</h1>
      <NotesList/>
      <NoteForm/>
      <EditNote note={exampleNote}/>
    </div>
  )
}

export default App


