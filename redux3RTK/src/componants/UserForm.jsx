import React, { useState } from 'react'
import { useAddUserMutation } from '../feature/api/apiSlice'

const UserForm = () => {
    const [formData,setFormData]=useState({
        name:'',
        email:''
    })
    const [addUser]=useAddUserMutation()
    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
       if(!formData.name || !formData.email){
        return
       }
        addUser(formData)
        setFormData({
            name:'',
            email:''
        })
    }
  return (
    <form onSubmit={handleSubmit}>
        <input 
        name='name'
        type="text" 
        placeholder='Enter the name'
        value={formData.name}
        onChange={handleChange}
        /> 
        <br/>
          <input 
          name='email'
          type="email" 
          placeholder='Enter the email'
          value={formData.email}
        onChange={handleChange}
          />
          <br/> 


          <button>login</button>
      
    </form>
  )
}

export default UserForm
