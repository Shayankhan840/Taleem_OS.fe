import React from "react";
import cardDetails from "../sections-details/detailsOfFeature";

const Features = () => {
    return (
        <section className="bg-[#f7f9f8] border-b border-gray-200 py-14 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">

            <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-10">

                {/* Heading */}
                <div className="flex flex-col items-center gap-4 text-center">

                    <h2 className="text-3xl md:text-4xl font-extrabold">
                        Everything your academy runs on
                    </h2>

                    <p className="w-full max-w-[620px] text-[#4f5f57] text-sm sm:text-base leading-7">
                        Built around how academies in DG Khan actually work —
                        paper registers, partial payments and parents on WhatsApp.
                    </p>

                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">

                    {cardDetails.map((card, index) => (
                        <Card
                            key={index}
                            icon={card.icon}
                            heading={card.heading}
                            para={card.para}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
};

export default Features;

const Card = ({ icon: Icon, heading, para }) => {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col gap-4 h-full">

            <div className="bg-[#e3f1e9] p-3 rounded-xl w-fit">
                <Icon />
            </div>

            <h3 className="text-lg font-bold text-[#06231a]">
                {heading}
            </h3>

            <p className="text-sm leading-6 text-[#4f5f57]">
                {para}
            </p>

        </div>
    );
};