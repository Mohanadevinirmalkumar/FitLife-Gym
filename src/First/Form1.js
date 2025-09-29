import React from 'react'

const Form1 = () => {
  const user=useInput
  
  const handleSubmit=()=>{
    console.log("Registered Sucessfully");
  }
  return (
    <form onSubmit={handleSubmit}>
    <div>
      <input type="text" placeholder='Enter the Name ' value={} onChange={}/>
      <input type="text" placeholder='Enter the Name 'value={} onChange={}/>
      <button type='submit'>Submit</button>
      <button type="button" onClick={}>Reset</button>
    </div>
    </form>
  )
}
export default Form1