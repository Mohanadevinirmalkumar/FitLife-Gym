import React from 'react'
import { useContext } from 'react';
import CounterContext from './CounterContext';

const ThemeContext = () => {
    const {theme}=useContext(CounterContext);
    const {setTheme}=useContext(CounterContext);
  return (
    <>
     <style>
        {`
        .dark{
            background-color:black;
      }
      .light{
            background-color:rgb(243, 243, 186)
      }`}
     </style>
    <body className={theme?"dark":"light"}>
      <button onClick={()=>setTheme((!theme))}>{theme?"dark":"light"}</button>
    </body>
    </>
  )
}

export default ThemeContext

