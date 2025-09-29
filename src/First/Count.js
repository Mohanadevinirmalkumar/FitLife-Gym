import React, {useState} from 'react'

const Count = () => {
    const[user,setUser]=useState("");
    const [password,setPassword]=useState("");
    const handleSubmit=()=>{
        alert(`Name:${user}
            Password:$(password)`)
    }


  return (
    <form onSubmit={handleSubmit}>
    <div>
        <label htmlFor='name'>UserName:</label>
      <input type="text" placeholder="Enter your name" value={user}
      onChange={(e)=>setUser(e.target.value)}/></br> 
      <input type="text" placeholder='Enter your Password' value={password}
      onChange={(e)=>setPassword(e.target.value)}/>
      </div>
    </form>
  )
}

export default Count
