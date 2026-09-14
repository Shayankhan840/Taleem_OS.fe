
import { useState } from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import validator from '../../../shared/utils/responseStatuses.js';
import { signUpForm, signInForm } from '../services/auth.service.js';
import { mailer } from '../services/mail.service.js'

const signUp = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");

    const isSignUp = location.pathname === '/sign-up';

    // const mailRes = {
    //     email,
    //     message: "thank you for using our app, this is your code. Please do not share it with anyone.",
    //     subject: "For verification purpose",
    //     code: ""
    // };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSignUp) {
            const res = await signUpForm({ email });
            console.log("verification code:", res.code || 'error');
            validator(res.status, toast.error, res.msg);

            // const mailPayload = {
            //     email: mailRes.email,
            //     message: mailRes.message,
            //     subject: mailRes.subject,
            //     code: res.code
            // };

            // const mail = await mailer(mailPayload);
            if (res.status == 201) {
                toast.success("code sent to you email");
                navigate('/code', { state: { email: email } });
            }
        } else {
            const res = await signInForm({ email });
            validator(res.status, toast.error, res.msg);
            if (res.status == 401) {
                return toast.error("user not found");
            }

            // const mailPayload = {
            //     email: mailRes.email,
            //     message: mailRes.message,
            //     subject: mailRes.subject,
            //     code: res.code
            // };

            // const mail = await mailer(mailPayload);
            if (res.status == 200) {
                toast.success("code sent to you email");
                navigate('/code', { state: { email: email } });
            }

        }
    };
    return (
        <div className="min-h-screen bg-slate-100 flex  justify-center px-4 py-10 ">
            <div className="h-fit bg-white rounded-3xl overflow-hidden">

                <div className="p-6 sm:p-12">
                    <div className="mx-auto mb-8 flex max-w-md justify-center rounded-2xl bg-slate-100 p-1">
                        <button
                            type="button"
                            onClick={() => navigate('/sign-up')}
                            className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${isSignUp ? "bg-white text-green-900 shadow-sm" : "text-slate-500"}`}
                        >
                            Sign Up
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/sign-in')}
                            className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${!isSignUp ? "bg-white text-green-900 shadow-sm" : "text-slate-500"}`}
                        >
                            Sign In
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                        <div key={isSignUp ? "signup" : "signin"} className="animate-[fadeIn_300ms_ease-in-out] space-y-4" >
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
                            className="w-full rounded-2xl bg-green-900 px-5 py-3 text-white text-sm font-semibold transition hover:bg-green-700"
                        >
                            {isSignUp ? "Sign Up" : "Sign In"}
                        </button>


                        <p className="rounded-2xl bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-900" role="status">
                            We sent you the code on this email
                        </p>


                    </form>
                </div>
            </div>
        </div>
    );
};

export default signUp;
