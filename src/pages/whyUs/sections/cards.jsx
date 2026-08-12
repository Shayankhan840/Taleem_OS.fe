import React from 'react'

const cards = ({ para, heading }) => {
    return (

        <div className="flex  item-center items-center gap-2 bg-[#f7f9f8] rounded-xl border border-gray-200">
            <div className=" flex flex-col w-70  h-32 p-4 gap-2">
                <h3 className="text-[#06231a] font-bold text-[18px]">{heading}</h3>
                <p className="text-[#4f5f57] text-[13.5px] ">
                    {para}
                </p>
            </div>
        </div>
    )
}

export default cards