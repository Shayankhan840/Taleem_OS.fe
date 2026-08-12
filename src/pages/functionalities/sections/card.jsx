import React from 'react'

const cards = ({icon:Icon, para, heading}) => {
    return (
       
        <div className="flex flex-col justify-center items-center gap-2">
            <div className=" flex flex-col bg-[#ffff] w-100 h-50 px-4 py-4 rounded-2xl gap-3">   
                <div className="bg-[#e3f1e9] p-2 w-fit rounded-xl">
                    <Icon />
                </div>
                <h3 className="text-[#06231a] font-bold text-[18px]">{heading}</h3>
                <p className="text-[#4f5f57] text-[14px]">
                    {para}
                </p>
            </div>
        </div>
    )
}

export default cards