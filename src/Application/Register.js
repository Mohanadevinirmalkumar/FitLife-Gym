import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate=useNavigate();
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [emailerror,setEmailerror]=useState("");
    const [passworderror,setPassworderror]=useState("");
    const [message,setMessage]=useState("");
    const emailcheck=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const handleS=(e)=>{
        e.preventDefault();
        setMessage("");
        setEmailerror("");
        setPassworderror("");

        if(!email && !password){
            setMessage("Form is Empty...");
        }else if(!emailcheck.test(email)){
            setEmailerror("Email must be invalid");
        }else if(password.length<=6){ 
            setPassworderror("Must be 6 character");
        }else{
             alert(`Register Sucessfully:${email} and ${password}` );
        }
    }
    const handleNavigate=()=>{
      navigate("/log");
    }

  return (
    <div>
      <center><h1>Register Form</h1></center>
      <form onSubmit={handleS}>

        <label>Username: </label>
        <input type="text" placeholder="Enter your username" /><br/><br/>

        <label>Phone: </label>
        <input type="text" placeholder="Enter your phone number" /><br/><br/>

        <label>Name: </label>
        {emailerror && <p style={{color:"blue"}}>{emailerror}</p>}
        <input 
          type="text" 
          placeholder="Enter the Name" 
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        /><br/><br/>

        <label>Password:</label>
        {passworderror && <p style={{color:"red"}}>{passworderror}</p>}
        <input 
          type="text" 
          placeholder="Enter the password" 
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        /><br/><br/>
        <label>Confirm Password: </label>
        <input type="password" placeholder="Re-enter your password" /><br/><br/>

        {message && <p style={{color:"blue"}}>{message}</p>}
        <button type="submit">Submit</button>
      </form>
      <button onClick={handleNavigate}>Move to Login</button>
    </div>
  )
}

export default Register
