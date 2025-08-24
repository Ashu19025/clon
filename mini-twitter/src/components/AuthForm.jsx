import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Login } from "../pages/Login";


const AuthForm = ()=>{

    const {signup,Login} = useAuth();
    const [isLogin,setIsLogin] = useState(true);
    const [email,setEmail] = useState("");  
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");  

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try{
            if(isLogin){
                await Login(email,password);
            }else{
                await signup(email,password);
            }
        }catch(err){
            setError(err.message);
        }
    };


     return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-sm"
      >
        <h2 className="text-xl font-bold text-center mb-4">
          {isLogin ? "Login" : "Sign Up"}
        </h2>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 border rounded-md"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border rounded-md"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>
        <p className="text-center mt-4 text-sm">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </form>
    </div>
  );
};


export default AuthForm;
