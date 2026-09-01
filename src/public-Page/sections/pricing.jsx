import React from "react";
import PricingCardLayout from "../../components/cards/pricing-section-card.jsx";
import getPricingCardDetails from "../../services/pricing.service.js"
import PricingCardLoader from '../../components/loaders/pricingCardLoader.jsx'
import { useEffect, useState } from "react" 


const Pricing = () => {

    const [cardDetails, setCardDetails] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getPricingCardDetails();
                if (data) {
                    setCardDetails(data);
                } else {
                    setError("Could not load pricing information.");
                }
            } catch (err) {
                setError("An error occurred while fetching pricing.");
            } finally {
                setIsLoading(false);
            }
        }

        fetchData();
    }, []);

    return (

        <section className="bg-[#f7f9f8] border-b border-gray-200 py-14 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-[1200px] mx-auto flex flex-col items-center gap-10">

                {/* Heading */}
                <div className="flex flex-col items-center text-center gap-4">
                    <h2 className="text-3xl md:text-4xl font-extrabold">
                        Simple monthly pricing, in rupees
                    </h2>
                    <p className="w-full max-w-[620px] text-[#4f5f57] text-sm sm:text-base leading-7">
                        No setup fee. Cancel any time. Your data stays yours.
                    </p>
                </div>

                {/* Pricing Cards States */}
                {isLoading && (
                    <div className=" flex flex-row gap-4  text-[#4f5f57] text-lg font-medium animate-pulse py-10">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <PricingCardLoader key={index} />
                        ))}
                    </div>
                )}

                {error && (
                    <div className="text-red-500 text-lg font-medium py-10">
                        {error}
                    </div>
                )}

                {!isLoading && !error && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">

                        {cardDetails.map((card, index) => (
                            <PricingCardLayout
                                key={index}
                                type="Most popular"
                                isPopular={card.popularity}
                                price={card.price}
                                students={card.studentCount}
                                heading={card.name}
                                detail1={card.features?.f1}
                                detail2={card.features?.f2}
                                detail3={card.features?.f3}
                            />
                        ))}
                    </div>
                )}


                <p className="text-center text-sm sm:text-base text-[#4f5f57] max-w-[700px]">
                    Running more than one branch? Contact us for multi-branch pricing.
                </p>
            </div>
        </section>
    );
}

export default Pricing;