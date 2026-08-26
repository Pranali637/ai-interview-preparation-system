import React from 'react'
import { useAuth } from '../auth/hooks/useAuth'
import { Link } from 'react-router-dom'
import "./Navbar.css"
import { useState } from 'react'
const Navbar = () => {
    const { user }=useAuth()
    const [open,setOpen] =useState(false)
  return (
    <nav className='main-Nav'>
    <div className='navbar-container'>
         <Link to={"/"}>Home</Link>
        {!user?
        (<>
           
        <Link className='first' to={"/features"}>Features</Link>
        
        <Link to={"/working"}>How It Works</Link>

        <Link to={"/contact"}>Contact</Link>

        <Link to={"/login"}>Login</Link>

        <Link to={"/signup"}>Signup</Link>
            </>) :
        (<>
        <Link className='first' to={"/myActivity"}>MyActivity</Link>
        
        <Link to={"/allMocks"}>MockInterview</Link>

        

        <Link onClick={()=>setOpen(!open)} >{user.username} ▼</Link>
         {
           open && (
            <div className='dropDown'>
             <Link to={"/Logout"}>Logout</Link>
             <Link to={"/profile"}>Profile</Link>
            </div>

           )
    } 
        </>)
            
            
        }

    </div>
    
        
    </nav>
  )
}

export default Navbar