import { createAsyncThunk } from "@reduxjs/toolkit"
import { createSlice } from "@reduxjs/toolkit"


export const fetchUser=createAsyncThunk("user/fetchUser",
    async()=>{
        const res=await fetch("https://jsonplaceholder.typicode.com/users");
        return await res.json();

    }
)


export const userSclice=createSlice({
    name:"users",
    initialState:{
        users:[],
        loading:false,
        error:null
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchUser.pending,(state)=>{
            state.loading=true;
        })
        builder.addCase(fetchUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.users=action.payload;
        })
        builder.addCase(fetchUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.error.message;
        })
    }
})

export default userSclice.reducer