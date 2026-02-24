import React from 'react'
import { useGetUsersQuery } from '../feature/api/apiSlice'

const UserList = () => {
    const {data:users,isLoading,error}=useGetUsersQuery()
    if(isLoading){
        return <div>Loading...</div>
    }
    if(error){
        return <div>Error:{error.message}</div>
    }
  return (
   <ul>
    {
        users.map((user)=>{
            return(
                <li key={user.id}>{user.name}-{user.email}</li>
            )
        })
    }
   </ul>
  )
}

export default UserList
