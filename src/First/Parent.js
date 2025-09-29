import React from 'react'

const Parent = () => {
    const handleParent=()=>{
        alert(`This is Parent Function`);
    }
    const handleChild=()=>{
        alert(`This is Child Function`);
    }
  return (
    <div>
     <h1>
        This is Parent component
     </h1>
     <button onClick={handleParent}>Parent Button</button>
     <Child greet={handleChild} name="Muruganatham" ></Child>
    </div>
  )
}

export default Parent
