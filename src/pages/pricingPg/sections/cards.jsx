import React from 'react'
import Button from '../../../shared/components/button'
import cardDetails from '../pricingUtilities/cardDetails.js';
const cards = ({ type, heading, price, students, detail1, detail2, detail3, className, isPopular }) => {
    return (
        <div className="flex flex-col">
            <div className={`flex flex-col  justify-between min-w-85  px-6 py-8 rounded-2xl gap-[10px]  border border-[#d9e2dd] ${isPopular == true ? "bg-[#06231a]" : "bg-[#ffff]"}`}>

                <div className="flex justify-between">
                    <span className={`text-[15px] font-bold ${isPopular == true ? 'text-[#ffff]' : 'text-[#06231a]'}`}>{heading}</span>
                    {isPopular == true && <span className="bg-[#b8860b] w-fit text-[11px] mb-1 px-[8px] py-[2px] text-[#ffffff] rounded-md ">{type}</span>}
                </div>

                <div className="flex gap-2 items-center">
                    <span className={`text-3xl font-bold    ${isPopular == true ? 'text-[#ffff]' : 'text-[#06231a]'}`}>{price}
                    </span>
                    <span className="text-[#4f5f57] text-[13px] mt-4">
                        /month
                    </span>
                </div>
                <span className={` text-[13px] mb-4 ${isPopular == true ? "text-[#ffffffd9]" : "text-[#0b1f17 ]"}`}>
                    {students}
                </span>
                <div className={`flex  flex-col  text-[13.5px] gap-2 ${isPopular == true ? 'text-[#ffffffd9]' : 'text-[#0b1f17]'}`}>
                    <p>{detail1}</p>
                    <p>{detail2}</p>
                    <p>{detail3}</p>
                </div>
                <Button text="Book a demo" className={`pricingCardButton ${isPopular == true ? "bg-amber-50 " : ""}`} />
            </div>
        </div >
    )
}


export default cards