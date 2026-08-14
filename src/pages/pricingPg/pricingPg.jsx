import React from 'react'
import Heading from './sections/heading';
import Card from './sections/cards'
import CardDetails from './pricingUtilities/cardDetails.js'
const pricingPg = () => {
    return (
        <div className="bg-[#f7f9f8] max-h-full border-b border-b-gray-200">
            <div className="flex flex-col justify-center items-center gap-8 py-18">
                <Heading />
                <div className="flex flex-row justify-center items-center gap-4">
                    {
                        CardDetails.map((card, index) =>
                            <Card key={index} type="Most popular" isPopular={card.isPopular} price={card.price} students={card.student} heading={card.heading} detail1={card.details.detail1} detail2={card.details.detail2} detail3={card.details.detail3} />
                        )
                    }
                </div>
                <div className="mb-5">
                    <p className="text-[15px] text-[#4f5f57] text-center">Running more than one branch? Contact us for multi-branch pricing.</p>
                </div>
            </div>
        </div>
    )
}


export default pricingPg