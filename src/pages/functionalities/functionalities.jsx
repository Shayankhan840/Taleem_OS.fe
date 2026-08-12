import React from 'react'
import Card from './sections/card.jsx'
import Heading from './sections/heading'
import cardDetails from './sections/deatilsOfCards.jsx'
const Functionalities = () => {


    return (
        <div className="bg-[#f7f9f8] py-[88px] border-b border-b-gray-200">
            <div className="flex flex-col justify-center items-center gap-8">
                <Heading />
                <div className="flex flex-wrap justify-center gap-4  p-2">
                    {
                        cardDetails.map((card, index) =>
                            < Card key={index} icon={(card.icon)} heading={card.heading} para={card.para} />
                        )
                    }
                </div>
            </div>
        </div>
    )
}
export default Functionalities




