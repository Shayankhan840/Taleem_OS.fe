import React from 'react'
import PricingCardLayout from '../../src/shared/components/cards/pricing-section-card'
import CardDetails from '../../src/services/pricing-section-Details.js'
const pricing = () => {
    return (
        <div className="bg-[#f7f9f8] max-h-full border-b border-b-gray-200">
            <div className="flex flex-col justify-center items-center gap-8 py-18">
                <div className="flex flex-col justify-center items-center gap-3 max-md:w-full max-md:text-center">
                    <span>
                        <h2 className="font-extrabold text-[35px]">
                            Simple monthly pricing, in rupees
                        </h2>
                    </span>
                    <span className="w-[620px]">
                        <p className="text-[#4f5f57] text-center">
                            No setup fee. Cancel any time. Your data stays yours.
                        </p>
                    </span>
                </div>
                <div className="flex flex-row justify-center items-center gap-4 max-md:flex-col">
                    {
                        CardDetails.map((card, index) =>
                            <PricingCardLayout key={index} type="Most popular" isPopular={card.isPopular} price={card.price} students={card.student} heading={card.heading} detail1={card.details.detail1} detail2={card.details.detail2} detail3={card.details.detail3} />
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


export default pricing