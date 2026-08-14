import React from 'react'
import Heading from './section/heading'
import CardDetails from './utitlities/detailsOfFeedbackPg.js'
import Card from './section/card'
const feedback = () => {
    return (
        <div className="bg-[#ffff] max-h-80">
            <div className="flex flex-col justify-center items-center gap-8 py-18">
                <Heading />
                <div className="flex flex-row justify-center items-center gap-4">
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

export default feedback