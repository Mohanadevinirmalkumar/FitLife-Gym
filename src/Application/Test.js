import React from 'react';


const Test = () => {
    const users=[
        {name:"Mona",email:"mona@gmail.com",age:18},
        {name:"Chandru",email:"chandru@gmail.com",age:15},
        {name:"Ravi",email:"ravi@gmail.com" ,age:19}
    ];
    const UserCard=(props)=>{
    return(
       <div>
            <h2>{props.name}</h2>
            <p>Email:{props.email}</p>
            <p>Age:{props.age}</p>
        </div>
    )
}
  return (
    <div>
      <h1>User List</h1>
      {
        users.map((user, index)=>(
            <UserCard key={index} name={user.name} email={user.email} age={user.age}/>
        ))
      }
    </div>
  );
}

export default Test;




