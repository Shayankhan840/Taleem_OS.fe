import React from 'react'
import { useRef, useState } from 'react';
const finance = () => {

    const [image, setImage] = useState(null);
    const fileUploading = useRef(null);
    const handleDivClick = () => {
        fileUploading.current.click();
    }
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(URL.createObjectURL(file));
        }
    }


    return (
        <div className="bg-white flex min-h-[574px] justify-center items-center border-b border-b-gray-400">

            <div className="flex flex-row  justify-center items-center gap-15 w-[1136px] max-md:flex-col max-md:w-full max-md:p-2">
                <div className="flex flex-col p-7  justify-between gap-5 max-w-175">
                    <div className="flex">
                        <span className="text-[12.5px] font-bold text-[#b8860b] ">THE CROWN JEWEL</span>
                    </div>
                    <h1 className="text-[34px] font-extrabold leading-tight">
                        One screen that answers the only question that matters
                    </h1>
                    <span><p className="text-[#4f5f57] text-[16px] font-medium" >Most academy owners find out about a bad month long after it is over. TaleemOS keeps fee collection and every expense in the same place, so profit or loss is a number you can read in 30 seconds — not a guess.</p></span>

                    <div className="flex flex-col gap-3">
                        <div className="flex  items-center gap-2">
                            <p className="bg-[#e3f1e9] px-2 rounded-sm text-[14px] font-bold text-[#046a44]">1</p>
                            <span className="text-[#0b1f17] font-medium text-[15px]">Total fees collected and collection rate, class by class</span>
                        </div>
                        <div className="flex  items-center gap-2">
                            <p className="bg-[#e3f1e9] px-2 rounded-sm text-[14px] font-bold text-[#046a44]">2</p>
                            <span className="text-[#0b1f17] font-medium text-[15px]">Every expense — rent, electricity, salaries, events, repairs</span>
                        </div>
                        <div className="flex  items-center gap-2">
                            <p className="bg-[#e3f1e9] px-2 rounded-sm text-[14px] font-bold text-[#046a44]">3</p>
                            <span className="text-[#0b1f17] font-medium text-[15px]">Net profit or loss, month by month, with cash flow for the year</span>
                        </div>
                        <div className="flex  items-center gap-2">
                            <p className="bg-[#e3f1e9] px-2 rounded-sm text-[14px] font-bold text-[#046a44]">4</p>
                            <span className="text-[#0b1f17] font-medium text-[15px]">
                                Cost per student, so you know what each seat actually earns</span>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center items-center w-[500px] min-h-[375px] bg-[#efe9e1] border border-dotted rounded-xl p-[12px] cursor-pointer max-md:w-[380px] max-md:p-2 " onClick={handleDivClick}>

                    {image ? <img src={image} alt="img" className="min-w-[500px] h-[375px] object-cover" /> : <div className="flex flex-col items-center gap-1" >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5 "></circle><path d="m21 15-5-5L5 21"></path></svg>
                        <p className="text-sm">Financial Dashoboard screenShot</p>
                    </div>
                    }
                    <input
                        type="file"
                        accept="image/*"
                        ref={fileUploading}
                        style={{ display: "none" }}
                        onChange={handleImageChange}
                    />
                </div>
            </div>
        </div>
    )
}

export default finance