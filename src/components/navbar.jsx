import React from "react";
import { NavLink } from "react-router-dom";
import Btn from "../shared/components/button";
import Toggle from "../shared/components/toogler";
import AppIcon from "../../src/shared/components/AppIcon";

const Navbar = () => {
    return (
        <header className="w-full border-b border-[#d9e2dd] bg-white h-[67px]">
            <div className="mx-auto flex h-[60px] max-w-[1200px] items-center justify-between px-6 lg:px-8">

                <div className="flex items-center gap-2">
                    <AppIcon  className="navbar-icon-style"/>

                    <div className="flex flex-col leading-none">
                        <span className="text-[18px] font-[800] tracking-[-0.3px] text-[#06231A]">
                            TaleemOS
                        </span>

                        <span className="mt-[2px] text-[11px] font-medium text-[#5F6B65]">
                            School Operating System
                        </span>
                    </div>
                </div>

                
                <nav className="max-md:hidden">
                    <ul className="flex items-center gap-[34px]">
                        <li>
                            <NavLink
                                className="link-style"
                            >
                                Features
                            </NavLink>
                        </li>

                        <li>
                            <NavLink className="link-style">
                                Profit & Loss
                            </NavLink>
                        </li>

                        <li>
                            <NavLink className="link-style">
                                Pricing
                            </NavLink>
                        </li>

                        <li>
                            <NavLink className="link-style">
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                
                <div className="flex items-center gap-4">
                    <Toggle />

                    <button className="text-[16px] font-semibold text-[#06231A] max-md:hidden">
                        Login
                    </button>

                    <Btn
                        text="Free Demo"
                        className="navbar-btn-style"
                    />
                </div>
            </div>
        </header>
    );
};

export default Navbar;