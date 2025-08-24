import {Children, createContext, useContext, useEffect, useState} from "react";

import {auth} from "../services/firebase";
import { onAuthStateChanged,signOut } from "firebase/auth";

const AuthContext = createContext();

export const  AuthProvider = ({Children})=>{
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        const unsubscibe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
            setLoading(false);
        });
        return unsubscibe;
    },[]);

    const logout = () => signOut(auth);
    return (
        <AuthContext.Provider value={{user,loading,logout}}>
            {Children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);