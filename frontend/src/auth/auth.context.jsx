import { Children} from "react";
import { createContext } from "react";
import { useState } from "react";



export const AuthContext=createContext()

export const AuthProvider=({children})=>{
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [errors, setError]=useState(false)
    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading,errors, setError}}>
        {children}
          </AuthContext.Provider>
    )
}