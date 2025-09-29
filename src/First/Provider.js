import React,{useState} from 'react'
import CounterContext from './CounterContext';
import Display from './Display';
import Increment from './Increment';
import Person from './Person';
import ThemeContext from './ThemeContext';

const Provider = () => {
    const [count,setCount]=useState(0);
    const [theme,setTheme]=useState(0);
    const personname="Mona";

    const handleIncrement=()=>{
        setCount(count+1);
    }
  return (
    <CounterContext.Provider value={{count ,handleIncrement,personname,theme,setTheme}}>
        <Display/>
        <Increment/>
         <Person/>
         <ThemeContext/>

    </CounterContext.Provider>
  )
}

export default Provider
