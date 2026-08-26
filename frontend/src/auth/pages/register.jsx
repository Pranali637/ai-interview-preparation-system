import React,{useState} from 'react'
import "../auth.form.scss"
import {Link,useNavigate} from "react-router"
import { useAuth } from '../hooks/useAuth'
const Register = () => {
const navigate=useNavigate()
const {loading,handleRegister}=useAuth()
const [username, setuserName] = useState(" ")
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")

    const handleSubmit=async(e)=>{
        e.preventDefault()
        await handleRegister({username,email,password})
 navigate("/")
        
    }
    if(loading){
        return (<main>Loading.....</main>)
    }

  return (
    <div>
     <main>
        <div className="form-container">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
        <div className="input-group">
            <label htmlFor="username">UserName</label>
            <input
            onChange={(e)=>(setuserName(e.target.value))} 
            type="text" 
            id="username" 
            name="username" placeholder="enter username"/>
</div>

<div className="input-group">
            <label htmlFor="email">Email</label>
            <input
            onChange={(e)=>(setEmail(e.target.value))} 
            type="email" 
            id="email" 
            name="email" placeholder="enter email"/>
</div>

<div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
            onChange={(e)=>(setPassword(e.target.value))}
            type="password" id="password" name="password" placeholder="enter password"/>
            </div>
       <button className='button primary-button'>Register</button>
            </form>
            <p>Already have an account <Link to={"/login"}>Login</Link></p>
        </div>

        
    </main>
   
    </div>
  )
}

export default Register
