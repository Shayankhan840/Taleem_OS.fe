import React from "react";
import PricingCardLayout from "../../shared/components/cards/pricing-section-card";
import CardDetails from "../../services/pricing-section-Details.js";

const Pricing = () => {
    return (
        <section className="bg-[#f7f9f8] border-b border-gray-200 py-14 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">

            <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-10">

                {/* Heading */}
                <div className="flex flex-col items-center text-center gap-4">

                    <h2 className="text-3xl md:text-4xl font-extrabold">
                        Simple monthly pricing, in rupees
                    </h2>

                    <p className="w-full max-w-[620px] text-[#4f5f57] text-sm sm:text-base leading-7">
                        No setup fee. Cancel any time.
                        Your data stays yours.
                    </p>

                </div>

                {/* Pricing Cards */}

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">

                    {CardDetails.map((card, index) => (
                        <PricingCardLayout
                            key={index}
                            type="Most popular"
                            isPopular={card.isPopular}
                            price={card.price}
                            students={card.student}
                            heading={card.heading}
                            detail1={card.details.detail1}
                            detail2={card.details.detail2}
                            detail3={card.details.detail3}
                        />
                    ))}

                </div>

                {/* Footer Text */}

                <p className="text-center text-sm sm:text-base text-[#4f5f57] max-w-[700px]">
                    Running more than one branch?
                    Contact us for multi-branch pricing.
                </p>

            </div>

        </section>
    );
};

export default Pricing;