import React from 'react'
import Heading from './sections/heading';
import Card from './sections/cards'
import CardDetails from './sections/cardDetails.js'
const whyUsPg = () => {
    return (
        <div className="flex justify-center items-center bg-[#ffff] py-27  h-40% border-b border-b-gray-200">
            <div className="flex flex-row w-300 pl-6">
                <Heading />
                <div className="flex flex-wrap justify-center gap-4 pl-10">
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

export default whyUsPg