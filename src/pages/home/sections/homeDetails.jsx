import React from 'react'
import Button from '../../../shared/components/button'
const homeDetails = () => {
    return (
        <div className="flex flex-col p-10 justify-between gap-6 max-w-175 ">
            <div className="flexv">
                <span className="text-[14px] font-medium bg-[#ffff] text-[#046a44] px-[12px] py-[6px] rounded-xl border-[#d9e2dd] border">For private academies with 50–300 students</span>
            </div>
            <h1 className="text-[48px] font-extrabold leading-tight">
                Know if your academy is actually making money
            </h1>
            <span><p className="text-[#4f5f57] text-[18px] font-medium" >Fees in, expenses out, students, results and WhatsApp reminders to parents — one system that runs your whole academy and shows your real profit at the end of every month.</p></span>
            <div className="flex flex-row gap-2">
                <Button text="Book a Free Demo" className="home-btn" />
                <Button text="Login to portal" className="home-login-btn" />
            </div>
            <div className="flex flex-col gap-2">
                <div className="flex  items-center gap-2">
                    <p className="bg-[#e3f1e9] p-1 rounded-sm"><svg data-dc-tpl="56" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path data-dc-tpl="57" d="M5 13l4 4L19 7"></path></svg></p>
                    <span className="text-[#0b1f17] font-medium text-[18px]">whatsapp reminder to parent in urdu</span>
                </div>
                <div className="flex  items-center gap-2">
                    <p className="bg-[#e3f1e9] p-1 rounded-sm"><svg data-dc-tpl="56" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path data-dc-tpl="57" d="M5 13l4 4L19 7"></path></svg></p>
                    <span className="text-[#0b1f17] font-medium text-[18px]">Every rupees in and out,tracked</span>
                </div>
                <div className="flex  items-center gap-2">
                    <p className="bg-[#e3f1e9] p-1 rounded-sm"><svg data-dc-tpl="56" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path data-dc-tpl="57" d="M5 13l4 4L19 7"></path></svg></p>
                    <span className="text-[#0b1f17] font-medium text-[18px]">we visit and set it up for you</span>
                </div>
            </div>
        </div>
    )
}
export default homeDetails;