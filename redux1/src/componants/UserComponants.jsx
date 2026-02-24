import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUser } from '../feature/user/userSlice';

const UserComponants = () => {
    const dispatch=useDispatch();
    const {users,loading,error}=useSelector((state)=>state.users);
    useEffect(()=>{
        dispatch(fetchUser())
    },[dispatch])
    if(loading){
        return <div>Loading ....</div>
    }
    if(error){
        return <div>Error:{error}</div>
    }
  return (
    <div>
      <h1>User List hai:</h1>
      <ul>
        {
            users.map((user)=>{ 
               return (
                <li key={user.id}>{user.name}&& {user.email}</li>
               ) 
})
        }
      </ul>
    </div>
  )
}

export default UserComponants
