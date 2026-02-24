
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from "axios"

export const addUser=createAsyncThunk("user/addUser",
    async(userData)=>{
        const response=await axios.post("http://localhost:3000/users",userData)
        return response.data;
    
})


const userSlice=createSlice({
    name:"user",
    initialState:{
        name:"",
        email:"",
        status:"idle",
        error:null
    },
    reducers:{
        updateName:(state,action)=>{
            state.name=action.payload
        },
        updateEmail:(state,action)=>{
            state.email=action.payload
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(addUser.pending,(state)=>{
            state.status="loading";
        })
        builder.addCase(addUser.fulfilled,(state)=>{
            state.status="succeeded";
          state.name='',
          state.email=''
        })
        builder.addCase(addUser.rejected,(state,action)=>{
            state.status="failed";
            state.error=action.error.message;
        })
    }
})

export const {updateName,updateEmail}=userSlice.actions
export default userSlice.reducer