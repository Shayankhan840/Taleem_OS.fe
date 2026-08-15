import React from 'react'
import Appicon from '../shared/components/AppIcon'
import Toggler from '../shared/components/toogler'
const footer = () => {
    return (
        <div className="bg-[#06231a] p-5 flex flex-col gap-5">


            <div className="flex flex-col justify-center items-center max-md:justify-start">

                <div className="flex flex-row justify-between w-290 items-center  border-b border-b-[#ffffff1f] max-md:flex-col max-md:w-full">
                    {/* appicon */}
                    <div className="flex flex-col gap-[14px] w-90">

                        <div className="flex flex-row gap-2 items-center">
                            <span>
                                <Appicon className="footer-icon-style" />
                            </span>
                            <span className="text-[#ffffff] font-bold text-[16.5px] text-center">
                                TaleemOS
                            </span>
                        </div>
                        <span>
                            <p className="text-[14.5px] text-[#ffffff99]">
                                A complete school operating system for private academies in DG Khan and across Pakistan — fees, expenses, results, attendance and parent communication in one place.
                            </p>
                        </span>
                    </div>



                    {/* section1 */}
                    <div className="flex flex-row max-md:flex-col justify-start">

                        <div className="p-5">
                            <ul className="footer-ul-style">
                                <li className="text-[14px] font-extrabold text-[#ffffff73]">Product</li>
                                <li className="footer-li-style">Feature</li>
                                <li className="footer-li-style">Profit&Losses</li>
                                <li className="footer-li-style">Pricing</li>
                                <li className="footer-li-style">Login</li>
                            </ul>
                        </div>
                        {/* section2 */}
                        <div className="p-5">
                            <ul className="footer-ul-style">
                                <li className="text-[14px] font-extrabold text-[#ffffff73]">Company</li>
                                <li className="footer-li-style">AboutUs</li>
                                <li className="footer-li-style">privacy policy</li>
                                <li className="footer-li-style">Term of Services</li>
                            </ul>
                        </div>
                        {/* section3 */}
                        <div className="p-5">
                            <ul className="footer-ul-style">
                                <li className="text-[14px] font-extrabold text-[#ffffff73]">Contact</li>
                                <li className="footer-li-style">+92 300 1234567</li>
                                <li className="footer-li-style">hello@taleemos.pk</li>
                                <li className="footer-li-style">Block 12, Dera Ghazi Khan, Punjab</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center items-center">

                <div className="flex justify-between w-290">
                    <p className="text-[12.5px] text-[#ffffff73]"> © 2026 TaleemOS. All rights reserved.</p>
                    <span>
                        <Toggler />
                    </span>
                </div>
            </div>
        </div>
    )
}

export default footer