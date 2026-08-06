import React from 'react'

const acadmeyFinance = () => {
    return (
        <div className=" bg-[#ffff] p-[22px] rounded-2xl border-[#d9e2dd] border">
            <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center">
                    <span className="font-bold text-[18px] text-[#60231A]">Acadmey Finance</span>
                    <span className="text-[#4f5f57] text-sm">july 2026</span>
                </div>
                <div className="flex flex-col gap-2 bg-[#046A44] px-4 py-5 rounded-2xl">
                    <span className="text-[#ffffffc7] text-sm">Net profit this month</span>
                    <span className="text-[#ffff] font-bold text-3xl">Rs 30,34,334</span>
                </div>
                <div className="flex flex-row justify-between gap-2">
                    <div className="flex flex-col bg-[#F7F9F8] rounded-2xl pl-5 pr-15 py-3 ">
                        <span className="text-[#4f5f57] text-sm">Fee collected</span>
                        <span className="text-[#60231A] text-xl font-bold">Rs 9,34,334</span>
                    </div>
                    <div className="flex flex-col  bg-[#F7F9F8] rounded-2xl pl-5 pr-15 py-3">
                        <span className="text-[#4f5f57] text-sm">Total expenses</span>
                        <span className="text-[#60231A] text-xl font-bold">Rs 5,34,334</span>
                    </div>
                </div>
                <div className="flex flex-col border-[#d9e2dd] border-b-2 pb-3 gap-2">
                    <span className="text-[#4f5f57] text-sm">collective vs expensive-last 7 months</span>
                    <div class="flex items-end gap-[7px] h-16">
                        <div class="flex-1 h-[52%] bg-[#d9e2dd] rounded-[3px]"></div>
                        <div class="flex-1 h-[68%] bg-[#d9e2dd] rounded-[3px]"></div>
                        <div class="flex-1 h-[44%] bg-[#d9e2dd] rounded-[3px]"></div>
                        <div class="flex-1 h-[86%] bg-[#046a44] rounded-[3px]"></div>
                        <div class="flex-1 h-[62%] bg-[#d9e2dd] rounded-[3px]"></div>
                        <div class="flex-1 h-[76%] bg-[#d9e2dd] rounded-[3px]"></div>
                        <div class="flex-1 h-[96%] bg-[#046a44] rounded-[3px]"></div>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="flex flex-row justify-between">
                        <span className="text-[#0B1F17] font-bold text-sm">Fee reminders sent on WhatsApp</span>
                        <span className="flex justify-center items-center bg-[#e3f1e9] text-[#046a44] text-[13px] text-center rounded-sm px-2  font-bold">112 sent</span>
                    </div>
                    <div className="flex flex-row justify-between">
                        <span className="text-[#0B1F17] font-bold text-sm">Defaulters past 15 days</span>
                        <span className="flex justify-center items-center bg-[#faf0d8] text-[#b8860b] text-[13px] text-center rounded-sm px-2 font-bold">9 pending</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default acadmeyFinance