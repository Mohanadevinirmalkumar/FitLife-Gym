import React,{useState} from 'react'

const Form = () => {
    const [user,setUser]=useState("");
    const [error,setError]=useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        setMessage("");
        setEmailerror("");
        setPasserror("");

    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
        <label for="Username">Username</label>
        <input type="text" placeholder="Enter the Name:" value={user}
        onChange={(e)=>setUser(e.target.value)}/>
        {error && <p style={{color:"red"}}>{error} </p>}
        <label for="Password" placeholder="Enter the password: " value={user}
        onChange={(e)=>setUser(e.target.value)}/>
        <button type="Submit">Submit</button>
        </form>
    </div>
    
  )
}

export default Form
