import React from 'react'

const card = ({ para, avatar, name, adress }) => {
    return (
        <div className=" bg-[#f7f9f8] border border-[#d9e2dd] rounded-2xl">
            <div className="flex flex-col gap-10 p-6 w-90 h-55 ">
                <span>
                    <p className="text-[15px] text-[#0b1f17]">
                        {para}
                    </p>
                </span>

                <div className="flex flex-col gap-3">
                    <p className="border border-gray-200"></p>
                    <div className="flex flex-row gap-2">
                        <span className="flex justify-center items-center bg-[#e3f1e9] text-[#046a44] text-[14px] font-bold w-[42px] h-[42px] rounded-3xl ">
                            {avatar}
                        </span>
                        <div className="flex flex-col justify-center">
                            <span className="text-[#06231a] text-[14px] font-bold">
                                {name}
                            </span>
                            <span className="text-[12.5px] text-[#4f5f57]">
                                {adress}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default card