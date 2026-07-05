import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const {loading,handleRegister}=useAuth();

    const navigate = useNavigate();

    const handleSubmit = (e) =>{
        e.preventDefault();
        handleRegister({username,email,password});
        navigate("/home");
    }

    if(loading){
        return(<main><h1>Loading...</h1></main>)
    }

    return (
        <div className="min-h-screen bg-primary flex items-center justify-center px-4">
            <form onSubmit={handleSubmit} className="w-full max-w-md bg-secondary border border-primary rounded-2xl shadow-2xl p-8">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary">
                        Create Account
                    </h1>
                    <p className="text-gray-400 mt-2">
                        Join us and start your journey today
                    </p>
                </div>

                <div className="mb-4">
                    <label className="block mb-2 text-primary">
                        Username
                    </label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full p-3 rounded-lg border border-gray-600 bg-transparent text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-2 text-primary">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full p-3 rounded-lg border border-gray-600 bg-transparent text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        required
                    />
                </div>

                <div className="mb-6">
                    <label className="block mb-2 text-primary">
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full p-3 rounded-lg border border-gray-600 bg-transparent text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-third text-primary font-semibold hover:scale-105 hover:bg-indigo-600 transition-all duration-300 cursor-pointer"
                >
                    Register
                </button>

                <p className="text-center text-gray-400 mt-6">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-indigo-400 hover:text-indigo-300"
                    >
                        Login
                    </Link>
                </p>

            </form>
        </div>
    );
};

export default Register;