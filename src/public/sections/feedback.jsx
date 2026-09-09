import React from "react";
import CardDetails from "../sections-details/detailsOfFeedback.js";

const Feedback = () => {
    return (
        <section className="bg-white border border-gray-100 py-14 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">

            <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-10">

                {/* Heading */}
                <div className="flex flex-col items-center gap-4 text-center">

                    <h2 className="text-3xl md:text-4xl font-extrabold">
                        What academy owners tell us
                    </h2>

                    <p className="w-full max-w-[620px] text-[#4f5f57] text-sm sm:text-base leading-7">
                        Owners in DG Khan district who moved off paper registers.
                    </p>

                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">

                    {CardDetails.map((card, index) => (
                        <Card
                            key={index}
                            para={card.para}
                            avatar={card.avatar}
                            name={card.name}
                            adress={card.adress}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
};

const Card = ({ para, avatar, name, adress }) => {
    return (
        <div className="bg-[#f7f9f8] border border-[#d9e2dd] rounded-2xl h-full">

            <div className="flex flex-col justify-between p-6 h-full gap-8">

                <p className="text-[15px] text-[#0b1f17] leading-7">
                    {para}
                </p>

                <div className="flex flex-col gap-4 mt-auto">

                    <div className="border-t border-[#d9e2dd]"></div>

                    <div className="flex items-center gap-3">

                        <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#e3f1e9] text-[#046a44] font-bold text-sm">
                            {avatar}
                        </span>

                        <div>

                            <h3 className="text-sm font-bold text-[#06231a]">
                                {name}
                            </h3>

                            <p className="text-xs text-[#4f5f57]">
                                {adress}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Feedback;