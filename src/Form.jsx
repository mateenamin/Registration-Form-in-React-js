import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const Form = () => {
    const data = {
        name : '',
        email : '',
        password : ''
    }
    const [inputData , setInputData] = useState(data);
    const [flag , setFlag] = useState(false);
    useEffect(()=>{
        console.log("Form Registered")
    },[flag])
    const handleData = (e)=>{
      
        setInputData({...inputData,[e.target.name]:e.target.value});
        console.log(inputData);
    }
     const handleSubmit = (e)=>{
       e.preventDefault();
       setFlag(true)
     }
  return (
    <>
    <pre>{(flag) ? <h2 className='ui-define'>Hello {inputData.name}, You are Resistered Successfully</h2> : ''}</pre>
    <form className='container' onSubmit={handleSubmit}>
        <div className='header'>
           <h1>Registration Form</h1>
        </div>
        <div>
            <input type="text" value={inputData.name}  placeholder="Enter your Name"name="name" onChange={handleData} required />
        </div>
        <div>
            <input type="text" value={inputData.email}  placeholder="Enter your email"name="email" onChange={handleData} required />
        </div>
        <div>
            <input type="text" value={inputData.password}  placeholder="Enter your password"name="password" onChange={handleData}required/>
        </div>
        <div>
            <button type='submit'>Submit</button>
        </div>
      
    </form>
    </>
  )
}

export default Form;
