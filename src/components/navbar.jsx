import React from 'react'
import Text from '../components/text';
import Btn from '../components/button';
import { NavLink } from 'react-router-dom';
import Toggle from '../components/toogle';
import AppIcon from '../components/icons';
const navbar = () => {
    return (
        <div className="flex items-center justify-center bg-amber-50">
          <div>
                <div className="flex flex-row w-350 h-[66.47px] gap-2 py-3.25 px-8 justify-between">
                    <div className="flex items-center gap-2">
                        <AppIcon />
                        <span className="font-bold text-xl">
                            TaleemOS
                            <p className="font-light text-sm">
                                School Operating System
                            </p>
                        </span>
                    </div>
                    <ul className="flex flex-row gap-7 items-center">
                        <li >
                            <NavLink className="text-[#0B1f17] font-medium text-[17px]">
                                Features
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className="text-[#0B1f17] font-medium text-[17px]">
                                Profit & Loss
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className="text-[#0B1f17] font-medium text-[17px]">
                                Pricing
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className="text-[#0B1f17] font-medium text-[17px]">
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                    <div className="flex flex-row items-center gap-2.5">
                        <Toggle />
                        <button className="text-[#06231A] px-2.25 py-1 font-medium">Login</button>
                        <Btn text="Free Demo" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default navbar;