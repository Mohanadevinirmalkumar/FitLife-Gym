import React from 'react'

const User = () => {
    const Usercard={
       
      name:"Mona",
     email:"mona@gmail.com",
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



export default User