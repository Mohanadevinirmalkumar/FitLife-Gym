
import React from 'react'

const Child = ({name,age,email}) => {
  return (
    <div>
      <h2>Name:{name}</h2>
      <h2>age:{age}</h2>
      <h2>email:{email}</h2>
    </div>
  )
}

export default Child