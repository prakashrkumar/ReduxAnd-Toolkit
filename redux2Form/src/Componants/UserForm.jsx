import React from 'react'
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { addUser, updateEmail, updateName } from '../features/user/userSlice';

const UserForm = () => {
    const dispatch=useDispatch();
    const {name,email,status}=useSelector((state)=>state.user)

    const handleSubmit=(event)=>{
        event.preventDefault();
-        dispatch(addUser(name,email))
+        dispatch(addUser({ name, email }))
    }

  return (
    <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter teh data' value={name} onChange={(event)=>dispatch(updateName(event.target.value))}/>
        <br/>
        <input type="text" placeholder='Email teh email' value={email} onChange={(event)=>dispatch(updateEmail(event.target.value))}/>
        <br/>
         <button type='submit'>Submit</button>
    
     {status==="loading" && <p>Loading...</p>}
     {status==="succeeded" && <p>Success</p>}
      {status==="failed" && <p>Error with login</p>}
       
    </form>
  )
}

export default UserForm
