import React from 'react'

const acadmeyFinance = () => {
    return (
        <div className="w-120 max-w-2xl bg-white rounded-2xl border border-[#d9e2dd] p-6">
            <div className="flex flex-col gap-5">

            
                <div className="flex items-center justify-between">
                    <span className="font-bold text-lg md:text-xl text-[#60231A]">
                        Academy Finance
                    </span>

                    <span className="text-[#4f5f57] text-sm">
                        July 2026
                    </span>
                </div>

                
                <div className="flex flex-col gap-2 bg-[#046A44] rounded-2xl p-5">
                    <span className="text-sm text-white/80">
                        Net profit this month
                    </span>

                    <span className="text-2xl md:text-3xl font-bold text-white">
                        Rs 30,34,334
                    </span>
                </div>

                
                <div className="flex flex-col md:flex-row gap-3">

                    <div className="flex-1 bg-[#F7F9F8] rounded-2xl p-4">
                        <span className="text-sm text-[#4f5f57]">
                            Fee collected
                        </span>

                        <p className="text-lg md:text-xl font-bold text-[#60231A] mt-1">
                            Rs 9,34,334
                        </p>
                    </div>

                    <div className="flex-1 bg-[#F7F9F8] rounded-2xl p-4">
                        <span className="text-sm text-[#4f5f57]">
                            Total expenses
                        </span>

                        <p className="text-lg md:text-xl font-bold text-[#60231A] mt-1">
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
    )
}

export default acadmeyFinance