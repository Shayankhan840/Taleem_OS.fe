import React from 'react'

import CardDetails from '../../src/services/detailsOfFeedbackPg.js'

const feedback = () => {
    return (
        <div className="bg-[#ffff] max-h-full border border-gray-100">
            <div className="flex flex-col justify-center items-center gap-8 py-18">
                <div className="flex flex-col justify-center items-center gap-3 max-md:w-full max-md:text-center">
                    <span>
                        <h2 className="font-extrabold text-[35px]">
                            What academy owners tell us
                        </h2>
                    </span>
                    <span className="w-[620px] max-md:w-[310px]">
                        <p className="text-[#4f5f57] text-center">
                            Owners in DG Khan district who moved off paper registers.
                        </p>
                    </span>
                </div>
                <div className="flex flex-row justify-center items-center gap-4 max-md:flex-col max-md:w-fit">
                    {
                        CardDetails.map((card, index) =>
                            <Card key={index} para={card.para} name={card.name} avatar={card.avatar} adress={card.adress} />
                        )
                    }
                </div>
            </div>
        </div>
    )
}
const Card = ({ para, avatar, name, adress }) => {
    return (
        <div className=" bg-[#f7f9f8] border border-[#d9e2dd] rounded-2xl">
            <div className="flex flex-col gap-10 p-6 w-90 h-550. ">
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
export default feedback