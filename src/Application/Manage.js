// import React from 'react';
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import HomePage from './HomePage';
// import Login from './Login';
// import Register from './Register';
// import { Link } from 'react-router-dom';

// const Manage = () => {
//   return (
//     <>
//     <div>
//         <BrowserRouter>
//         <nav>
//             <Link to="/">HomePage</Link>
//             <Link to="/log">Login</Link>
//             <Link to="/reg">Register</Link>
//         </nav>
//         <Routes>
//             <Route path='/' element={<HomePage/>}/> 
//             <Route path='/log' element={<Login/>}/> 
//             <Route path='/reg' element={<Register/>}/> 
//         </Routes>
//         </BrowserRouter>
//     </div>
//     </> 
//   );
// }

// export default Manage;
import React, { lazy, Suspense } from 'react'
import {BrowserRouter,  Link,  Route, Routes } from "react-router-dom"
// import HomePage from './HomePage'
//import About from './About'
// import Contact from './Contact'
// import Home1 from './Home1'
// import Home from './Home'
// import Login from './Loginp'
// import Register from './Registeration'
const Home1=lazy(()=>import("./Home1"))
const About=lazy(()=>import("./About"))
const Contact=lazy(()=>import("./Contact"))

const Manage = () => {
  return (
    <>
      <BrowserRouter>
      <Suspense fallback={<h1>Loading....</h1>}>
       
      <nav>
        <Link to="/Home1">Home1</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
      </nav>
     
      <Routes>
        <Route path='/' element={<Home1/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Contact' element={<Contact/>}/>
            
      </Routes>
    </Suspense>
      </BrowserRouter>
    </>
  )
}

export default Manage
