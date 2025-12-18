import React from 'react'
import Nav from './Components/NavBar'
import Hero from "./Components/Hero"
import NavBar from './Components/NavBar'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Home from "./Router/Home"
import Menu from "./Router/Menu"
import About from "./Router/About"
import Contact from "./Router/Contact"
import Login from './Components/Login'
import NavBack from './Components/NavBack'

const App = () => {
  return (
    <div>
      
   
  
    <BrowserRouter>
    <NavBar/>

    <Routes>
      <Route path='/Home' element={<Home/>} />
      <Route path='/Menu' element={<Menu/>} />
      <Route path='/About' element={<About/>} />
      <Route path='/Contact' element={<Contact/>} />
      <Route path='/Login' element={<Login/>} />
    
    </Routes>
    </BrowserRouter>
    
   <NavBack/>
    
    
    </div>
  )
}

export default App

