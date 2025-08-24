import {Navigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import {Login } from "../pages/Login";

const ProtectedRoute = ({children})=>{

    const {user,Loading} = useAuth();
    if(Loading) return <h1>Loading....</h1>;
    return user ? children : <Navigate to="/login"/>;
}

export default ProtectedRoute;