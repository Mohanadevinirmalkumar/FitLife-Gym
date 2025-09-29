import React from 'react'

const Child = ({greet,name,age,mobile="9994958139" }) => {
  return (
    <div>
      <h1>This is Child component</h1>
      <h1>Name:{name}</h1>
      <h1>Age:{age}</h1>
      <h1>Mobile:{mobile}</h1>
      <button onClick={greet}>Child Button</button>
    </div>
  )
}

export default Child
