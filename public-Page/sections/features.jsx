import React from 'react'

// import Heading from './sections/heading.js'
import cardDetails from '../../src/services/featrure-page-detais'
const features = () => {


    return (
        <div className="bg-[#f7f9f8] py-[88px] border-b border-b-gray-200 ">
            <div className="flex flex-col justify-center items-center gap-8">
                <div className="flex flex-col justify-center items-center gap-3 max-md:p-2">
                    <span>
                        <h2 className="font-extrabold text-[35px] max-md:text-[18px]">
                            Everything your academy runs on
                        </h2>
                    </span>
                    <span className="w-[620px] max-md:w-fit">
                        <p className="text-[#4f5f57] text-center">
                            Built around how academies in DG Khan actually work — paper registers, partial payments, and parents on WhatsApp.
                        </p>
                    </span>
                </div>
                <div className="flex flex-wrap justify-center gap-4  p-2">
                    {
                        cardDetails.map((card, index) =>
                            <Card key={index} icon={(card.icon)} heading={card.heading} para={card.para} />
                        )
                    }
                </div>
            </div>
        </div>
    )
}
export default features




const Card = ({ icon: Icon, para, heading }) => {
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
