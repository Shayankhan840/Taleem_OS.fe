import Button from '../../../shared/components/button'
import React from 'react'

const para = "Most academy owners find out about a bad month long after it is over. TaleemOS keeps fee collection and every expense in the same place, so profit or loss is a number you can read in 30 seconds — not a guess."
const financeDetails = () => {
    return (
        <div className="flex flex-col p-7   justify-between gap-5 max-w-175">
            <div className="flex">
                <span className="text-[12.5px] font-bold text-[#b8860b] ">THE CROWN JEWEL</span>
            </div>
            <h1 className="text-[34px] font-extrabold leading-tight">
                One screen that answers the only question that matters
            </h1>
            <span><p className="text-[#4f5f57] text-[16px] font-medium" >{para}</p></span>

            <div className="flex flex-col gap-3">
                <div className="flex  items-center gap-2">
                    <p className="bg-[#e3f1e9] px-2 rounded-sm text-[14px] font-bold text-[#046a44]">1</p>
                    <span className="text-[#0b1f17] font-medium text-[15px]">Total fees collected and collection rate, class by class</span>
                </div>
                <div className="flex  items-center gap-2">
                    <p className="bg-[#e3f1e9] px-2 rounded-sm text-[14px] font-bold text-[#046a44]">2</p>
                    <span className="text-[#0b1f17] font-medium text-[15px]">Every expense — rent, electricity, salaries, events, repairs</span>
                </div>
                <div className="flex  items-center gap-2">
                    <p className="bg-[#e3f1e9] px-2 rounded-sm text-[14px] font-bold text-[#046a44]">3</p>
                    <span className="text-[#0b1f17] font-medium text-[15px]">Net profit or loss, month by month, with cash flow for the year</span>
                </div>
                <div className="flex  items-center gap-2">
                    <p className="bg-[#e3f1e9] px-2 rounded-sm text-[14px] font-bold text-[#046a44]">4</p>
                    <span className="text-[#0b1f17] font-medium text-[15px]">
                        Cost per student, so you know what each seat actually earns</span>
                </div>
            </div>
        </div>
    )
}
export default financeDetails;