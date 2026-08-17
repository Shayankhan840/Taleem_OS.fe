import React, { useRef, useState } from "react";

const Finance = () => {
    const [image, setImage] = useState(null);
    const fileUploading = useRef(null);

    const handleDivClick = () => {
        fileUploading.current.click();
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(URL.createObjectURL(file));
        }
    };

    return (
        <section className="bg-white border-b border-gray-300 py-14 md:py-20 px-4 sm:px-6 lg:px-8">

            <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

                {/* Left Content */}
                <div className="w-full lg:max-w-[620px] flex flex-col gap-5">

                    <span className="text-xs font-bold text-[#b8860b] tracking-wide">
                        THE CROWN JEWEL
                    </span>

                    <h1 className="text-3xl lg:text-[34px] font-extrabold leading-tight">
                        One screen that answers the only question that matters
                    </h1>

                    <p className="text-[#4f5f57] text-sm sm:text-base leading-7">
                        Most academy owners find out about a bad month long after it is over.
                        TaleemOS keeps fee collection and every expense in the same place,
                        so profit or loss is a number you can read in 30 seconds —
                        not a guess.
                    </p>

                    <div className="flex flex-col gap-4">

                        <div className="flex items-start gap-3">
                            <span className="bg-[#e3f1e9] px-2 py-1 rounded text-sm font-bold text-[#046A44]">
                                1
                            </span>

                            <p className="text-sm sm:text-base font-medium text-[#0B1F17]">
                                Total fees collected and collection rate, class by class
                            </p>
                        </div>

                        <div className="flex items-start gap-3">
                            <span className="bg-[#e3f1e9] px-2 py-1 rounded text-sm font-bold text-[#046A44]">
                                2
                            </span>

                            <p className="text-sm sm:text-base font-medium text-[#0B1F17]">
                                Every expense — rent, electricity, salaries,
                                events and repairs
                            </p>
                        </div>

                        <div className="flex items-start gap-3">
                            <span className="bg-[#e3f1e9] px-2 py-1 rounded text-sm font-bold text-[#046A44]">
                                3
                            </span>

                            <p className="text-sm sm:text-base font-medium text-[#0B1F17]">
                                Net profit or loss month by month with yearly cash flow
                            </p>
                        </div>

                        <div className="flex items-start gap-3">
                            <span className="bg-[#e3f1e9] px-2 py-1 rounded text-sm font-bold text-[#046A44]">
                                4
                            </span>

                            <p className="text-sm sm:text-base font-medium text-[#0B1F17]">
                                Cost per student, so you know what each seat actually earns
                            </p>
                        </div>

                    </div>

                </div>

                {/* Right Image Upload */}
                <div
                    onClick={handleDivClick}
                    className="w-full max-w-[500px] min-h-[300px] sm:min-h-[350px] bg-[#efe9e1] border border-dashed rounded-xl p-1  cursor-pointer flex justify-center items-center"
                >

                    {image ? (
                        <img
                            src={image}
                            alt="Dashboard"
                            className="w-full h-full object-cover rounded-lg"
                        />
                    ) : (
                        <div className="flex flex-col items-center gap-2">

                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                <circle cx="8.5" cy="8.5" r="1.5" />
                                <path d="M21 15l-5-5L5 21" />
                            </svg>

                            <p className="text-sm text-center">
                                Financial Dashboard Screenshot
                            </p>

                        </div>
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        ref={fileUploading}
                        hidden
                        onChange={handleImageChange}
                    />

                </div>

            </div>

        </section>
    );
};

export default Finance;