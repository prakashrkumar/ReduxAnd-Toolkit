import {configureStore} from "@reduxjs/toolkit"
import counterReducer from "../feature/counter/counterSlice"
import authReducer from "../feature/Auth/authSlice"
import userReducer from "../feature/user/userSlice"


const loggerMiddleware=storeAPI=>next=>action=>{
   console.log("Dispatching action ", action)
    const result= next(action);
    console.log("Next state", storeAPI.getState())
    return result;
}
export const store=configureStore({

reducer:{
    counter:counterReducer,
    auth:authReducer,
    users:userReducer,
},
middleware:(getDefaultMiddleware)=>
     getDefaultMiddleware().concat(loggerMiddleware)




//devTools:false


})