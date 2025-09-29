import React from 'react'

const Test1 = () => {
    const Usercard={
       
      name:"Mona",
     email:"Mona@gmail.com",
     age:22
    }

    
    
    
  
  return (
    <>
    <div>
      <h1>Name:{Usercard.name}</h1>
      <h2>Email:{Usercard.email}</h2>
      <h2>Age:{Usercard.age}</h2>
    </div>
    
    </>
  
  )
}



export default Test1