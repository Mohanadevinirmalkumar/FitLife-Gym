import React from 'react'

const List = () => {
    const fruits=["apple","orange","Mango"];
  return (
    <div>
      <ol>
        {
            fruits.map((value,index)=>(
                <li key={index}>{value}</li>
            ))
        }
      </ol>
    </div>
  )
}

export default List
