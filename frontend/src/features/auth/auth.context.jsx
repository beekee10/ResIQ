import { createContext,useState, useEffect } from "react";
import { getProfile } from "./services/auth.api.js";

export const AuthContext = createContext();

export const AuthProvider = ({children}) =>{

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // This lets the app know whether a user is already logged in when it first loads.
    useEffect(() => {
        const getAndSet = async()=>{
            try {
                const data = await getProfile();    // 2. fetches the currently logged-in user's profile from the backend.
                if (data && data.user) {
                    setUser(data.user);             // 3. If the backend returns user data, it updates the user state.
                }
            } catch (error) {
                console.error("Failed to load user profile:", error);
            } finally {
                setLoading(false);                  // 4. Sets loading to false, indicating that the initial authentication check is complete.
            }
        }
        getAndSet()
    }, []); // 1.runs once when the component mounts.

    return(
        <AuthContext.Provider value={{user,setUser,loading,setLoading}}>
            {children}
        </AuthContext.Provider>
    )
}