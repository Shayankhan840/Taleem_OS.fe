import React from 'react'
import Heading from './sections/heading';
import Card from './sections/cards'
import CardDetails from './pricingUtilities/cardDetails.js'
const pricingPg = () => {
    return (
        <div className="bg-[#f7f9f8]">
            <div>
                <Heading />
                <div className="flex flex-row justify-center items-center gap-2">
                    {
                       CardDetails.map((card, index)=>
                        <Card key={index} type="Most popular" isPopular={card.isPopular} price={card.price } students={card.student} heading={card.heading  } detail1={card.details.detail1} detail2={card.details.detail2} detail3={card.details.detail3} />
                    )
                    }    
                </div>
            </div>
        </div>
    )
}


export default pricingPg