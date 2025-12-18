import React from 'react'
import main from "../images/main.jpeg"
import { Link } from 'react-router-dom'





const NavBar=()=> {

  return (

    <div className='navbar'>
      <img src={main} alt="" />
     
    <ul>
         
     <li><Link style={{color:"#fff8f0"}} to="/Home">HOME</Link></li>
     <li><Link  style={{color:"#fff8f0"}}to="/Menu">MENU</Link></li>
     <li><Link style={{color:"#fff8f0"}} to="/About">ABOUT</Link></li>
     <li><Link style={{color:"#fff8f0"}}to="/Contact">CONTACT</Link></li>
      
      </ul>

    <Link to="/Login"><button className='btn1'>LOGIN</button></Link>

    

 
    
   
    </div>
  )
}

export default NavBar








