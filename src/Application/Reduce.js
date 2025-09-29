// import React, {useReducer} from 'react';

// const reducer=(state,action)=>{
//     switch(action.type){
//         case "Increment":
//             return state+1;
//             case "Decrement":
//                 return state-1;
//                 case "Reset":
//                     return 0;
//                     default:
//                         return state;
//     }
// }
// const Reduce = () => {
//     const [state,dispatch] =useReducer(reducer, 0);
//   return (
//     <div>
//         <h1>{state}</h1>
//      <button onClick={()=>dispatch({type:"Increment"})}>Increment</button>
//      <button onClick={()=>dispatch({type:"Decrement"})}>Decrement</button>
//      <button onClick={()=>dispatch({type:"Reset"})}>Reset</button>
//     </div>
//   );
// }

// export default Reduce;

import React, {useReducer} from 'react';

const reducer=(state,action)=>{
    switch(action.type){
        case "Monday":
            return "Monday";
            case "Tuesday":
                return "Tuesday";
                case "Wednesday":
                    return "Wednesday";
                    case "Thursday":
                        return "Thursday";
                        case "Friday":
                            return "Friday";
                            

                    default:
                        return "";
    }
}
const Reduce = () => {
    const [state,dispatch] =useReducer(reducer, 0);
  return (
    <div>
        <h1>{state}</h1>
     <button onClick={()=>dispatch({type:"Monday"})}>Monday</button><br></br>
     <button onClick={()=>dispatch({type:"Tuesday"})}>Tuesday</button><br></br>
     <button onClick={()=>dispatch({type:"Wednesday"})}>Wednesday</button><br></br>
     <button onClick={()=>dispatch({type:"Thursday"})}>Thursday</button><br></br>
     <button onClick={()=>dispatch({type:"Friday"})}>Friday</button><br></br>
    </div>
  );
}

export default Reduce;
