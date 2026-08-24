import React from "react";
import CardDetails from "../sections-details/whyUS-section-details.js";

const WhyUsPg = () => {
    return (
        <section className="flex justify-center bg-white border-b border-gray-200 py-14 md:py-20 lg:py-28 px-4 sm:px-6 lg:px-8">

            <div className="w-full max-w-[1200px] flex flex-col lg:flex-row gap-10 lg:gap-16">

                {/* Left Section */}
                <div className="w-full lg:max-w-[420px] flex flex-col gap-4">

                    <span className="text-[#b8860b] text-xs font-bold tracking-wide">
                        WHY ACADEMIES PICK US
                    </span>

                    <h2 className="text-3xl lg:text-[32px] font-extrabold leading-tight">
                        A local company, not a helpline in another city
                    </h2>

                    <p className="text-[#4f5f57] text-sm sm:text-base leading-7">
                        Software from Lahore sends you a support ticket.
                        We sit in your office, in your language,
                        until it works.
                    </p>

                </div>

                {/* Cards */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">

                    {CardDetails.map((card, index) => (
                        <Card
                            key={index}
                            heading={card.heading}
                            para={card.para}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
};

const Card = ({ heading, para }) => {
    return (
        <div className="bg-[#f7f9f8] border border-gray-200 rounded-xl p-5 flex">

            <div className="flex flex-col gap-3 w-full min-h-[130px]">

                <h3 className="text-[#06231a] font-bold text-lg">
                    {heading}
                </h3>

                <p className="text-[#4f5f57] text-sm leading-6">
                    {para}
                </p>

            </div>

        </div>
    );
};

export default WhyUsPg;