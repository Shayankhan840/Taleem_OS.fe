import React from 'react'
// import Heading from './sections/heading'
import Button from '../../src/shared/components/button'
const contactUs = () => {

    const cubicBg = "repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.043) 0px, rgba(255, 255, 255, 0.043) 1px, transparent 1px, transparent 22px), repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.043) 0px, rgba(255, 255, 255, 0.043) 1px, transparent 1px, transparent 22px) rgb(2, 59, 37)"

    return (
        <div className="bg-green-950" style={{ background: cubicBg }}>
            <div className="flex flex-col justify-center items-center gap-8 py-18">
                <div className="flex flex-col p-8 justify-between gap-3 max-w-160">

                    <h1 className="text-[32px] font-bold text-[#ffffff] leading-tight max-md:text-center">
                        See your own numbers in one screen
                    </h1>
                    <span><p className="text-[#ffffff8c] text-[15.5px] font-medium text-center" >Book a free demo. We will come to your academy, set it up with your real fee and expense data, and show you your last month’s profit.</p></span>
                    <div className="flex flex-row gap-2 justify-center items-center">
                        <Button text="Book a Free Demo" className="contact-Book-btn" />
                        <Button text="Message us on whatsapp" className="contact-btn" />
                    </div>
                    <p className="text-center text-[12.5px] text-[#ffffff8c]">No commitment. First month setup and training included</p>
                </div>
            </div>
        </div>
    )
}
export default contactUs

