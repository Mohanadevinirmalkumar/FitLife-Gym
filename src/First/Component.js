// import React,{useState} from 'react'

// const Component = () => {
//     const [input,setInput]=useState("");
//     const [update,setUpdate]=useState([]);
//     const handleSubmit=(e)=>{
//         e.preventDefault();
//         if(input!==""){
//            setUpdate([...update,input]);
//            setInput("");
//         }
//     }
//     const Remove=(value)=>{
//         setUpdate(update.filter((item)=>item!==value))
//     }
//   return (
//     <>
//     <div>
//       <form onSubmit={handleSubmit} >
//         <label>Username:</label>
//         <input type="text" placeholder="Enter the value" value={input}
//         onChange={(e)=>setInput(e.target.value)}></input>
//         <button type="submit">Add</button>

//       </form>
//     </div>
//     <div>
//         <ol>
//             {
//                 update.map((value,index)=>(
//                    <li key={index}>{value}
//                     <button onClick={()=>Remove(value)}>Remove</button></li> 
//                 ))
//             }
//         </ol>
//     </div>
//     </>
//   )
// }

// export default Component

import React,{useState} from 'react'

const Component = () => {
    const [input,setInput]=useState("");
    const [update,setUpdate]=useState([]);
    const [edit,setEdit]=useState(null);
    const handleSubmit=(e)=>{
        e.preventDefault();
        // if(input!==""){
        //    setUpdate([...update,input]);
        //    setInput("");
        // }
        if(edit!==null){
            setUpdate(update.map((item)=>(item===edit?input:item)));
            setEdit(null);
        }else{
            setUpdate([...update,input])
        }
        setInput("")
    }
    const Remove=(value)=>{
        setUpdate(update.filter((item)=>item!==value))
    }
    const Update=(value)=>{
        setInput(value);
        setEdit(value);
    }
  return (
    <>
    <div>
      <form onSubmit={handleSubmit} >
        <label>Username:</label>
        <input type="text" placeholder="Enter the value" value={input}
        onChange={(e)=>setInput(e.target.value)}></input>
        <button type="submit">Add</button>

      </form>
    </div>
    <div>
        <ol>
            {
                update.map((value,index)=>(
                   <li key={index}>{value}
                    <button onClick={()=>Remove(value)}>Remove</button>
                    <button onClick={()=>Update(value)}>Update</button>
                    </li> 
                ))
            }
        </ol>
    </div>
    </>
  )
}

export default Component

