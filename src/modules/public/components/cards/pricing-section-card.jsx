import React from "react";
import Button from "../../../../shared/components/button";

const Cards = ({
    type,
    heading,
    price,
    students,
    detail1,
    detail2,
    detail3,
    isPopular,
}) => {
    return (
        <div className="w-full">

            <div
                className={`flex flex-col justify-between h-full w-full rounded-2xl border border-[#d9e2dd] px-6 py-8 gap-4 ${isPopular == 'medium' ? "bg-[#06231a]" : "bg-white"
                    }`}
            >

                {/* Heading */}
                <div className="flex justify-between items-start gap-2">

                    <span
                        className={`text-lg font-bold ${isPopular == 'medium' ? "text-white" : "text-[#06231a]"
                            }`}
                    >
                        {heading}
                    </span>

                    {isPopular == 'medium' && (
                        <span className="bg-[#b8860b] text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                            {type}
                        </span>
                    )}

                </div>

                {/* Price */}
                <div className="flex items-end gap-2">

                    <span
                        className={`text-4xl font-bold ${isPopular == 'medium' ? "text-white" : "text-[#06231a]"
                            }`}
                    >
                        {price}
                    </span>

                    <span className="text-sm text-[#4f5f57] mb-1">
                        /month
                    </span>

                </div>

                {/* Students */}
                <p
                    className={`text-sm ${isPopular == 'medium' ? "text-[#ffffffd9]" : "text-[#0b1f17]"
                        }`}
                >
                    {students}
                </p>

                {/* Features */}
                <div
                    className={`flex flex-col gap-3 text-sm leading-6 ${isPopular == 'medium' ? "text-[#ffffffd9]" : "text-[#0b1f17]"
                        }`}
                >
                    <p>{detail1}</p>
                    <p>{detail2}</p>
                    <p>{detail3}</p>
                </div>

                {/* Button */}
                <Button
                    text="Book a Demo"
                    className={`pricingCardButton w-full ${isPopular == 'medium' ? "bg-amber-50" : ""
                        }`}
                />

            </div>

        </div>
    );
};

export default Cards;