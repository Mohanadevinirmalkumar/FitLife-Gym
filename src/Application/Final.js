import React, { lazy, Suspense } from 'react'
import {BrowserRouter,  Link,  Route, Routes } from "react-router-dom"
const Home1=lazy(()=>import("./Home1"))
const Contact=lazy(()=>import("./Contact"))
const About=lazy(()=>import("./About"))

const Final = () => {
  return (
    <>
      <BrowserRouter>
      <Suspense fallback={<h1>Loading....</h1>}>
       
      <nav>
        <Link to="/Contact">Contact</Link>
        <Link to="//About">About</Link>
      </nav>
     
      <Routes>
        <Route path='/' element={<Home1/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/About' element={<About/>}/>
            
      </Routes>
    </Suspense>
      </BrowserRouter>
    </>
  )
}

export default Final