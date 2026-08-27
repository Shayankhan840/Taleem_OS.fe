
import React, { useState } from "react";
import { toast } from 'react-toastify';
import validator from '../utils/responseStatuses.js';
import { signupForm } from '../services/auth.service.js';

const signUp = () => {
    const [Email, setEmail] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await signupForm({ email: Email });
        console.log("verification code:", res.code);
        validator(res.status, toast.error);
    };

    return (
        <div className="min-h-screen bg-slate-100 flex  justify-center px-4 py-10 ">
            <div className="h-fit bg-white rounded-3xl overflow-hidden">

                <div className="p-6 sm:p-12">
                    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                        <div>
                           
                            <input
                                id="email"
                                type="email"
                                value={Email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="mt-2 block w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full rounded-2xl bg-green-900 px-5 py-3 text-white text-sm font-semibold transition hover:bg-green-700"
                        >
                            Sign Up
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default signUp;
