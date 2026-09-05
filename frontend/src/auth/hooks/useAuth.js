import { useContext ,useEffect} from "react";
import { AuthContext } from "../auth.context";
import {login ,register,logout} from "../services/auth.api"
import { getme } from "../services/auth.api";
export const useAuth=()=>{
    const context=useContext(AuthContext)
    const {user,setUser,loading,setLoading,errors, setError}=context

    const handleLogin=async({email,password})=>{
        setLoading(true)
        try {
            const data=await login({email,password})
            console.log(data);
            if(data.msg=="failure"){
                setError(true)
            }
           setUser(data.user)
        }  catch (error) {
            console.log(error)
        }  finally{
           setLoading(false)
        }
        
    
}
    const handleRegister=async({username,email,password})=>{
     setLoading(true)
     try {
        const data=await register({username,email,password})
       console.log(data);
       
        setUser(data.payload)
     } catch (err) {
    console.log(err.response);
    console.log(err.response?.data);
    throw err; // rethrow so the caller knows it failed
}finally{
        setLoading(false)
     }
        
        
    }

    const handleLogout=async()=>{
        setLoading(true)
        await logout()

        setUser(null)
        setLoading(false)
    }


    const logoutHook=async()=>{

        try{
          setUser(null)
        }catch(err){
         console.log(err);
         
        }
    }
    useEffect(() => {
    const getAndSetuser=async()=>{
        try {
            const data=await getme()
    setUser(data.user)
        } catch (error) {
    console.log(error);
    
        }finally{
    setLoading(false)
        }
    }
    getAndSetuser()
}, [])


    return {user,loading,handleRegister,handleLogin,handleLogout,errors, setError,logoutHook}
}