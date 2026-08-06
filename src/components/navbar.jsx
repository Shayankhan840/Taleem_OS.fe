import React from 'react'
import Text from '../components/text';
import Btn from '../shared/components/button';
import { NavLink } from 'react-router-dom';
import Toggle from '../shared/components/toogler';
import AppIcon from '../components/icons';
import ExpanderBtn from '../components/expanderBtn'; 
const navbar = () => {
    return (
        <div className="flex items-center justify-center bg-[#ffff] border-b-[#d9e2dd] border">

            <div className="flex flex-row  gap-2 py-3.25 px-15 w-350 justify-between">
                <div className="flex items-center gap-2">
                    <AppIcon />

                    <div className="">
                        <span className="font-extrabold text-[18px]">
                            TaleemOS
                        </span>
                        <p className="font-light font-medium text-[12px] text-[#4f5f57]">
                            School Operating System
                        </p>
                    </div>
                </div>
                <ul className="flex gap-7 items-center md:flex-row">
                    <li  >
                        <NavLink
                            className="link-style">
                            Features
                        </NavLink>
                    </li>
                    <li>
                        <NavLink className="link-style">
                            Profit & Loss
                        </NavLink>
                    </li>
                    <li>
                        <NavLink className="link-style ">
                            Pricing
                        </NavLink>
                    </li>
                    <li>
                        <NavLink className="link-style ">
                            Contact
                        </NavLink>
                    </li>
                </ul>

                <div className="flex  items-center gap-2.5">
                    <Toggle />
                    <button className="text-[#06231A] px-2.25 py-1 font-bold text-[17px]">Login</button>
                    <Btn text="Free Demo" className="primary-btn" />
                </div>
            </div>
        </div>
    )
}

export default navbar;