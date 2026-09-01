
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import validator from '../utils/responseStatuses.js';
import { signupForm, signInForm } from '../services/auth.service.js';

const signUp = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [isSignUp, setIsSignUp] = useState(true);
    // const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSignUp) {
            const res = await signupForm({ name, email, password });
            console.log("verification code:", res.code);
            validator(res.status, toast.error, res.msg);

        } else {
            const res = await signInForm({ email });
            validator(res.status, toast.error, res.msg);
            toast.success("successfully logged in");
        }
    };

    const handleSignUpClick = () => {
        if (isSignUp && name && email && password) {
            navigate('/code');
        }
    }
    return (
        <div className="min-h-screen bg-slate-100 flex  justify-center px-4 py-10 ">
            <div className="h-fit bg-white rounded-3xl overflow-hidden">

                <div className="p-6 sm:p-12">
                    <div className="mx-auto mb-8 flex max-w-md justify-center rounded-2xl bg-slate-100 p-1">
                        <button
                            type="button"
                            onClick={() => setIsSignUp(true)}
                            className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${isSignUp ? "bg-white text-green-900 shadow-sm" : "text-slate-500"}`}
                        >
                            Sign Up
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsSignUp(false)}
                            className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${!isSignUp ? "bg-white text-green-900 shadow-sm" : "text-slate-500"}`}
                        >
                            Sign In
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                        <div key={isSignUp ? "signup" : "signin"} className="animate-[fadeIn_300ms_ease-in-out] space-y-4">
                            {isSignUp && (
                                <>
                                    <input
                                        id="name"
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Full name"
                                        className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                                    />
                                    <input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Password"
                                        className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                                    />
                                </>
                            )}

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                            />
                        </div>
                        <button
                            type="submit"
                            onClick={handleSignUpClick}
                            className="w-full rounded-2xl bg-green-900 px-5 py-3 text-white text-sm font-semibold transition hover:bg-green-700"
                        >
                            {isSignUp ? "Sign Up" : "Sign In"}
                        </button>

                        {isSignUp && (
                            <p className="rounded-2xl bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-900" role="status">
                                We sent you the code on this email
                            </p>
                        )}

                    </form>
                </div>
            </div>
        </div>
    );
};

export default signUp;
