
import React, { useState } from 'react'
import { useUpdateNoteMutation } from '../feature/notes/notesApi';

const EditNote = ({note}) => {
    const [title,setTitle]=useState(note.title);
        const[content,setContent]=useState(note.content);
        const[updateNote, {isLoading,isError,error}]=useUpdateNoteMutation();

  const handleSubmit=async(e)=>{
    e.preventDefault();
    await updateNote({id:note.id,title,content})
  }
 return (
    <form onSubmit={handleSubmit}>
        <input 
        type="text"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        placeholder='Title'
        disabled={isLoading}
        />
        <br/>
        <textarea
        value={content}
        onChange={(e)=>setContent(e.target.value)}
        placeholder='Enter Content'
     
        disabled={isLoading}
        

        
        />
        <button type='submit' disabled={isLoading}>update Note</button>
        {
            isError && <div>Error:{error.data.message}</div>
        }
    </form>
  )
}

export default EditNote

