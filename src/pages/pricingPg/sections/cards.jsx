import React from 'react'
import Button from '../../../shared/components/button'
const cards = ({ type, heading, price, students, Detail1, Detail2, Detail3, className}) => {
    return (
        <div className="flex flex-col">
            <span>{type}</span>
            <div>
                <span>
                    {heading}
                </span>
                <span>
                    {price}
                    <span>
                        /month
                    </span>
                </span>
                <span>
                    {students}
                </span>
                <div>
                    <p>{Detail1}</p>
                    <p>{Detail2}</p>
                    <p>{Detail3}</p>
                </div>
                <Button text="Book a demo" />
            </div>
        </div>
    )
}


export default cards