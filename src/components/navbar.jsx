import React from 'react'
import Text from '../components/text';
import Btn from '../components/button';
import { NavLink } from 'react-router-dom';
import Toggle from '../components/toogler';
import AppIcon from '../components/icons';
import ExpanderBtn from '../components/expanderBtn';
const navbar = () => {
    return (
        <div className="flex items-center justify-center bg-amber-500">
            <div className=" w-full ">
                <div className="flex flex-row  gap-2 py-3.25 px-15 justify-between">
                    <div className="flex items-center gap-2">
                        <AppIcon />
                        <span className="font-extrabold text-xl">
                            TaleemOS
                            <p className="font-light text-sm">
                                School Operating System
                            </p>
                        </span>
                    </div>
                    <ul className="flex gap-7 items-center md:flex-row max-md:hidden">
                        <li >
                            <NavLink to="/signin"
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
                        <Btn text="Free Demo" />
                    </div>
                    <ExpanderBtn />
                </div>
            </div>
        </div>
    )
}

export default navbar;