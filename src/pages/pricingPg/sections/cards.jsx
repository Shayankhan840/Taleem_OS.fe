import React from 'react'
import Button from '../../../shared/components/button'
import cardDetails from '../pricingUtilities/cardDetails.js';
const cards = ({ type, heading, price, students, detail1, detail2, detail3, className, isPopular }) => {
    return (
        <div className="flex flex-col  border border-amber-50">
                {isPopular == true && <span className="bg-[#b8860b] w-fit text-[10px] px-[6px] py-[2px] text-[#ffffff] rounded-md">{type}</span>}
            <div className={`flex flex-col max-w-fit p-5 rounded-2xl ${isPopular == true ? "bg-[#06231a]" : "bg-[#ffff]"}`}>
                <span className={`text-[15px] font-bold ${isPopular == true ? 'text-[#ffff]' : 'text-[#06231a]'}`}>
                    {heading}
                </span>
                <span className={`font-bold ${isPopular == true ? 'text-[#ffff]' : 'text-[#06231a]'}`}>
                    {price}
                    <span className="text-[#4f5f57] text-[13px]">
                        /month
                    </span>
                </span>
                <span className={`${isPopular == true ? "text-[#ffffffd9]" : "text-[#0b1f17 ]"}`}>
                    {students}
                </span>
                <div className={`flex  flex-col ${isPopular == true ? 'text-[#ffffffd9]' : 'text-[#0b1f17]'}`}>
                    <p>{detail1}</p>
                    <p>{detail2}</p>
                    <p>{detail3}</p>
                </div>
                <Button text="Book a demo" className={`font-bold ${isPopular == true ?"bg-amber-50 border border-amber-100" : ""}`} />
            </div>
        </div >
    )
}


export default cards