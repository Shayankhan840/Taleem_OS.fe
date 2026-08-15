import React from 'react'

import CardDetails from '../../src/services/whyUS-section-details.js'
const whyUsPg = () => {
    return (
        <div className="flex justify-center items-center bg-[#ffff] py-27  h-40% border-b border-b-gray-200 max-md:py-13">
            <div className="flex flex-row w-300 pl-6 max-md:flex-col max-md:w-full max-md:gap-5">
                <div className="flex flex-col w-220 max-md:w-110">
                    <span className="text-[#b8860b] text-[12.5px] font-bold">WHY ACADMIES PICK US</span>
                    <span>
                        <h2 className="text-[32px] font-extrabold">
                            A local company, not a helpline in another city
                        </h2>
                    </span>
                    <span>
                        <p className="text-[#4f5f57] text-[15.5px] w-96 tracking-wider">
                            Software from Lahore sends you a support ticket. We sit in your office, in your language, until it works.
                        </p>
                    </span>
                </div>
                <div className="flex flex-wrap justify-center gap-4 max-md:w-full">
                    {
                        CardDetails.map((card, index) =>
                            <Card key={index} heading={card.heading} para={card.para} />
                        )
                    }
                </div>
            </div>
        </div>
    )
}
const Card = ({ para, heading }) => {
    return (

        <div className="flex  item-center items-center gap-2 bg-[#f7f9f8] rounded-xl border border-gray-200">
            <div className=" flex flex-col w-70  h-32 p-4 gap-2 max-md:w-90">
                <h3 className="text-[#06231a] font-bold text-[18px]">{heading}</h3>
                <p className="text-[#4f5f57] text-[13.5px] ">
                    {para}
                </p>
            </div>
        </div>
    )
}


export default whyUsPg