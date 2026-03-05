
import { configureStore } from "@reduxjs/toolkit";
import { notesApi } from "../feature/notes/notesApi";
export const store =configureStore({
 reducer:{
    [notesApi.reducerPath]:notesApi.reducer
 },
 middleware:(getDefaultMiddleware)=>{
    return getDefaultMiddleware().concat(notesApi.middleware)
 }
})