import { useEffect, useState } from "react";
import { verifier, newCode } from '../services/auth.service.js'


import { toast } from 'react-toastify'
import { useNavigate, useLocation } from "react-router-dom";
import responseValidator from '../../../shared/utils/responseStatuses.js';
// import Timer from '../Components/oneMinuteTimer';
export default function CodeVerification() {
  const [code, setCode] = useState("");
  // const [email, setEmail] = useState("");
  const [status, setStatus] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const navigate = useNavigate();
  const { state } = useLocation()
  const userEmail = state?.email;

  useEffect(() => {
    if (cooldown === 0) return;
    const timer = setInterval(() => {
      setCooldown((remaining) => Math.max(remaining - 1, 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleChange = (event) => {
    const digitsOnly = event.target.value
    setCode(digitsOnly);
  };

  const handleCodeResend = async (event) => {
    event.preventDefault();
    if (cooldown > 0) return;

    const res = await newCode({ email: userEmail});
    responseValidator(res.status, toast.error, res.msg);
    if (res.status === 200) {
      toast.success("A new code has been sent.");
      setCooldown(60);
    }
  };




  const handleSubmit = async (event) => {
    event.preventDefault();
    if (code.length !== 8) {
      setError("Please enter the full 8-digit code.");
      return;
    }
    const res = await verifier({ email: userEmail, code: code });
    console.log(res);
    console.log("mei hu status", res.status);
    if (res.status == 429) {
      setStatus(true);
      setCooldown(10);
    }
          
    responseValidator(res.status, toast.error, res.msg);


    if (res.status == 200) {
      toast.success(`authenticate successfully`);
      navigate('/home');
    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#eef4ff] to-[#f8f9ff] p-5 font-sans">
      <div className="w-full max-w-[420px] rounded-[18px] bg-white p-8 shadow-[0_12px_30px_rgba(20,30,80,0.12)]">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf1ff] text-3xl">
            🔐
          </div>
          <h2 className="m-0 text-[28px] font-bold text-[#1d1f2b]">Verification</h2>
          <p className="mt-3 text-[15px] text-[#687385]">
            Enter the 8-digit code sent to you.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label
            htmlFor="verification-code"
            className="mb-2.5 block text-sm font-semibold text-[#2a3042]"
          >
            Code
          </label>

          <input
            id="verification-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={handleChange}
            maxLength={8}
            placeholder="12345678"
            className={`w-full box-border rounded-xl border bg-[#f9fbff] px-3.5 py-4 text-center text-[22px] tracking-[6px] text-[#1d1f2b] outline-none placeholder:text-slate-400 ${error ? "border-[#e53935]" : "border-[#dfe6f4]"
              }`}
          />

          {error && <p className="mt-3 text-[13px] text-[#d93025]">{error}</p>}

          <button
            type="submit"
            className="mt-5 w-full rounded-xl bg-[#2f6bff] px-4 py-3.5 text-base font-bold text-white transition hover:bg-[#255ee5] focus:outline-none focus:ring-2 focus:ring-[#2f6bff] focus:ring-offset-2"
          >
            Verify Code
          </button>
          {status && (<div className="mt-4 flex items-center justify-center rounded-xl border border-[#e3eaf9] bg-[#f6f9ff] px-3 py-2 text-sm font-medium text-[#51607a] shadow-sm">
            <button
              type="button"
              onClick={handleCodeResend}
              disabled={cooldown > 0}
              className="disabled:cursor-not-allowed disabled:opacity-60"
            >
              {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
            </button>
          </div>)}
        </form>
      </div>
    </div>
  );
}
