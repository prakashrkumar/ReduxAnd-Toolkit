import React from 'react'
import { useDispatch,useSelector } from 'react-redux';
import { login, logout } from '../feature/Auth/authSlice';

const AuthControl = () => {
    const dispatch= useDispatch();
    const {isLoggedIn,user}=useSelector((state)=>state.auth);
    const handleLogin=()=>{
        
        const userData={
            name:"prakash",
            email:"prakash@123",
        }
           dispatch(login(userData))
        
    }
  return (
    <div>
       {
        isLoggedIn?(
            <>
            <h1>Wellcome to {user.name}</h1>
            <h2>email:{user.email}</h2>
            <button onClick={()=>dispatch(logout())}>Logout</button>
            </>
        ):(
            <button onClick={handleLogin}>Login</button>
        )
       } 
    </div>
  )
}

export default AuthControl
