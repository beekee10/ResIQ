import { useContext } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, logout, register } from "../services/auth.api.js";

export const useAuth = () =>{

    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading} = context;

    const handleLogin = async ({email,password}) =>{
        setLoading(true);
        try{
            const data = await login({email,password}) ;     // login function will return a user and that will be stored inside data
            setUser(data.user);
        }
        catch(err){
            console.log(err)
        }
        finally{
            setLoading(false);
        } 
    }

    const handleRegister = async ({username,email,password}) =>{
        setLoading(true);
        try{
            const data = await register({username,email,password}) ;     // register function will return a user and that will be stored inside data
            setUser(data.user);
        }
        catch(err){
            console.log(err)
        }
        finally{
            setLoading(false);
        } 
    }

    const handleLogout = async () =>{
        setLoading(true);
        try{
            await logout() ;
            setUser(null)     
        }
        catch(err){
            console.log(err)
        }
        finally{
            setLoading(false);
        } 
    }

    return{user, loading, handleLogin, handleRegister, handleLogout}
    
}


