import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loginUser } from "../features/auth/authThunk";
import { toast } from "react-toastify";
import { Loader } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const isLoading = useSelector((state) => state.auth.loading);
    const { error } = useSelector((state) => state.auth);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            toast.error("All fields are required");
            return;
        }

        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(email)) {
            toast.error("Enter a valid email address");
            return;
        }
        try {
            const res = await dispatch(loginUser({email,password})).unwrap();
            toast.success("Login successfull");
            if(res?.role==="admin"){
                navigate("/adminDashboard")
            } else {
                navigate("/");
            }
        } catch (error) {
            toast.error(error || "Invalid email or password");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border border-[#636CCB]/30">

                {/* Top Accent Bar */}
                <div className="w-14 h-1 bg-[#6E8CFB] rounded-full mx-auto mb-4"></div>

                {/* Heading */}
                <h2 className="text-2xl font-bold text-center text-[#3C467B]">
                    Welcome Back
                </h2>
                <p className="text-sm text-center text-[#50589C] mb-6">
                    Login to continue
                </p>

                {/* Form */}
                <form className="space-y-5" onSubmit={handleLogin}>

                    {/* Email */}
                    <div>
                        <label className="block mb-1 text-sm font-medium text-[#3C467B]">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="w-full px-4 py-2.5 border border-[#50589C]/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6E8CFB]"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block mb-1 text-sm font-medium text-[#3C467B]">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 border border-[#50589C]/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6E8CFB]"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    {error && <p className="text-red-500 font-semibold mt-2">{error}</p>}

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full bg-[#6E8CFB] hover:bg-[#636CCB] text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.01]"
                        disabled={isLoading}
                    >
                        {isLoading ? (<Loader className="w-6 h-6 animate-spin text-center mx-auto" />) : ("Login")}

                    </button>
                </form>

                {/* Footer Text */}
                <p className="text-center text-sm text-[#50589C] mt-5">
                    Don’t have an account?{" "}
                    <Link to="/signup">
                        <span className="text-[#6E8CFB] font-semibold cursor-pointer hover:underline">
                            Sign Up
                        </span>
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default LoginPage;
