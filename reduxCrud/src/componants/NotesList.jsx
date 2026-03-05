import React from 'react'
import { useDeleteNoteMutation, useGetNotesQuery } from "../feature/notes/notesApi";

const NotesList=()=>{
const {data:notes,isLoading}=useGetNotesQuery();
const[deleteNote]=useDeleteNoteMutation;

if(isLoading){
    return <div>Loading...</div>
}
console.log(notes)
return(
   <div>
  {
    notes &&
    notes.map((note)=>(
        <div key={note.id}>
            <h1>{note.title}</h1>
            <p>{note.content}</p>

            <button onClick={()=>deleteNote(note.id)}>Delete</button>
            

        </div>
    ))
  }
   </div>
)


}

export default NotesList