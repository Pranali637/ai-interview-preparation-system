import React,{useState} from 'react'
import "../auth.form.scss"
import {Link,useNavigate} from "react-router"
import { useAuth } from '../hooks/useAuth'
const Login = () => {
const {loading,handleLogin,errors}=useAuth()
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const navigate=useNavigate()
    const handleSubmit=async(e)=>{
        e.preventDefault()
        await handleLogin({email,password})
        navigate("/")
    }
if(loading){
    return (<main>Loading....</main>)
}
  return (
    
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
        <div className="input-group">
            <label htmlFor="email">Email</label>
            <input 
            onChange={(e)=>{setEmail(e.target.value)}}
            type="email" 
            id="email" 
            name="email" placeholder="enter email"/>
</div>
<div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
            onChange={(e)=>{setPassword(e.target.value)}}
            type="password" id="password" name="password" placeholder="enter password"/>
            </div>
       <button className='button primary-button'>Login</button>
            </form>
            <p>Don't have an account <Link to={"/register"}>Register</Link></p>
            {errors && (
    <p className="error-message">
        Invalid credentials
    </p>
)}
        </div>
    </main>
  )
}

export default Login
