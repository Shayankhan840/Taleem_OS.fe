import React from 'react'
// import AcadmeyFinanceDetails from './sections/acadmeyFinanceDetails'
// import HomeDetails from './sections/homeDetails'
import Button from '../../src/shared/components/button'
const home = () => {

  const cubicBg = "repeating-linear-gradient(45deg, rgba(4, 106, 68, 0.05) 0px, rgba(4, 106, 68, 0.05) 1px, transparent 1px, transparent 22px), repeating-linear-gradient(-45deg, rgba(4, 106, 68, 0.05) 0px, rgba(4, 106, 68, 0.05) 1px, transparent 1px, transparent 22px) rgb(247, 249, 248)"

  return (
    <div className="bg-white flex min-h-screen justify-center items-center border-b border-b-gray-200" style={{ background: cubicBg }} >
      <div className="flex flex-row  justify-center items-center gap-20 mt-8 ">
          {/* know you acadmey... */}
        <div className="flex flex-col p-8 justify-between gap-3 max-w-160 ">
          <div className="flex">
            <span className="text-[14px] font-medium bg-[#ffff] text-[#046a44] px-3 py-1 rounded-md border-[#d9e2dd] border">For private academies with 50–300 students</span>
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


        {/* Acadmey finacae dashboard */}
        <div className="w-105   bg-white rounded-2xl border border-[#d9e2dd] p-5 mr-12">
          <div className="flex flex-col gap-2">


            <div className="flex items-center justify-between">
              <span className="font-bold  md:text-md text-[#60231A]">
                Academy Finance
              </span>

              <span className="text-[#4f5f57] text-[11.5px]">
                July 2026
              </span>
            </div>


            <div className="flex flex-col gap-2 bg-[#046A44] rounded-2xl p-5 ">
              <span className="text-sm text-white/80">
                Net profit this month
              </span>

              <span className="text-2xl md:text-2xl font-bold text-white">
                Rs 30,34,334
              </span>
            </div>


            <div className="flex flex-col md:flex-row gap-3">

              <div className="flex-1 bg-[#F7F9F8] rounded-2xl p-3 border border-gray-200">
                <span className="text-sm text-[#4f5f57]">
                  Fee collected
                </span>

                <p className="text-lg md:text-md font-bold text-[#60231A] mt-1">
                  Rs 9,34,334
                </p>
              </div>

              <div className="flex-1 bg-[#F7F9F8] rounded-2xl p-3 border border-gray-200">
                <span className="text-sm text-[#4f5f57]">
                  Total expenses
                </span>

                <p className="text-lg md:text-md font-bold text-[#60231A] mt-1">
                  Rs 5,34,334
                </p>
              </div>

            </div>


            <div className="border-b-2 border-[#d9e2dd] pb-4">
              <span className="text-sm text-[#4f5f57]">
                Collection vs Expenses - Last 7 Months
              </span>

              <div className="flex items-end gap-2 h-20 mt-3">

                <div className="flex-1 h-[52%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[68%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[44%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[86%] bg-[#046A44] rounded"></div>
                <div className="flex-1 h-[62%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[76%] bg-[#d9e2dd] rounded"></div>
                <div className="flex-1 h-[96%] bg-[#046A44] rounded"></div>

              </div>
            </div>


            <div className="flex flex-col gap-3">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <span className="text-sm font-bold text-[#0B1F17]">
                  Fee reminders sent on WhatsApp
                </span>

                <span className="self-start sm:self-auto bg-[#e3f1e9] text-[#046A44] text-xs md:text-sm font-bold px-3 py-1 rounded-md">
                  112 Sent
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <span className="text-sm font-bold text-[#0B1F17]">
                  Defaulters past 15 days
                </span>

                <span className="self-start sm:self-auto bg-[#faf0d8] text-[#b8860b] text-xs md:text-sm font-bold px-3 py-1 rounded-md">
                  9 Pending
                </span>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default home