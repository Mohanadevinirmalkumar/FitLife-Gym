import React,{useState} from 'react'
import Count from './Count';

const Controlled = () => {
    const[taggle,setTaggle]=useState(false);
  return (
    <div>
      <button onClick={()=>setTaggle(!taggle)}>
        {taggle ? "show":"Hide"}
      </button>
      {taggle && <Count/>}
    </div>
  )
}

export default Controlled
