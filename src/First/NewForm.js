// import react from 'react'
import useInput from './UseInput.js'

const NewForm = () => {
  const user=useInput("");
  const pass=useInput("");

    const handleSubmit=()=>{
        alert(`Registered Successfully`);
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Username:</label>
        <input type="text" placeholder="Enter the name" value={user.data}
        onChange={user.handleChange}/>
        <br></br>
        <br></br>
        <label>Password</label>
        <input type="Password" placeholder="Enter the Password" value={pass.data}
        onChange={pass.handleChange}/>
        <br></br>
        <br></br>
       < button type="submit">Submit</button>
       <br></br>
       <br></br>
       <button onClick={()=>{user.Reset();pass.Reset()}}>Reset</button>
      </form>
    </div>
  )
}

export default NewForm
