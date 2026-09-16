import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Btn from "../../../shared/components/button";
import Toggle from "../../../shared/components/toogler";
import AppIcon from "../../../shared/components/AppIcon";
// import contact from '../pages/contactUS'
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const handleSignUpClick = () => {
        navigate('/sign-up');
    }
    return (
        <header className="w-full border-b border-[#d9e2dd] bg-white">
            <div className="mx-auto flex h-[67px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <div className="flex items-center justify-center gap-1">
                    <AppIcon className="navbar-icon-style" />


                    <div className="flex flex-col leading-none">
                        <span className="flex flex-col gap-0.5 md:text-[18px] font-[800] tracking-[-0.3px] text-[#06231A]">
                            TaleemOS
                            <p className="text-[10px] md:text-[11px] font-medium text-[#5F6B65]"> School Operating System</p>
                        </span>
                    </div>
                </div>



                <nav className="hidden md:block">
                    <ul className="flex items-center justify-center gap-2 lg:gap-8">
                        <li>
                            <NavLink
                                to="/home/profile"
                                className={({ isActive }) =>
                                    `link-style ${isActive ? "block rounded-md bg-[#E8F3ED] px-3 py-2 font-semibold text-[#06231A]" : "text-[#5F6B65]"}`
                                }
                                onClick={() => setIsOpen(false)}
                            >
                                Proile
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/features"
                                className={({ isActive }) =>
                                    `link-style ${isActive ? "block rounded-md bg-[#E8F3ED] px-3 py-2 font-semibold text-[#06231A]" : "text-[#5F6B65]"}`
                                }
                                onClick={() => setIsOpen(false)}
                            >
                                Profit & Loss
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/pricing"
                                className={({ isActive }) =>
                                    `link-style ${isActive ? "block rounded-md bg-[#E8F3ED] px-3 py-2 font-semibold text-[#06231A]" : "text-[#5F6B65]"}`
                                }
                                onClick={() => setIsOpen(false)}
                            >
                                Pricing
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                to="/contact"
                                className={({ isActive }) =>
                                    `link-style ${isActive ? "block rounded-md bg-[#E8F3ED] px-3 py-2 font-semibold text-[#06231A]" : "text-[#5F6B65]"}`
                                }
                                onClick={() => setIsOpen(false)}
                            >
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                {/* Right Side */}
                <div className="flex items-center justify-center gap-3 md-max:">

                    <Toggle />

                    {/* Desktop Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        {/* <button className="text-[16px] font-semibold text-[#06231A]">
                            Login
                        </button> */}

                        <Btn
                            text="Log Out"
                            className="navbar-btn-style"
                            onMyClick={handleSignUpClick}
                        />
                    </div>


                    <button
                        className="md:hidden flex items-center justify-center w-10 h-10 rounded-md border border-[#D9E2DD]"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        )}
                    </button>

                </div>
            </div>


            <div
                className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen
                    ? "max-h-[500px] opacity-`100"
                    : "max-h-0 opacity-0"
                    }`}
            >
                <div className="border-t border-[#d9e2dd] bg-white px-4 py-5 shadow-md">

                    <ul className="flex flex-col gap-5">

                        <li>
                            <NavLink
                                className="link-style"
                                onClick={() => setIsOpen(false)}
                            >
                                Profile
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                className="link-style"
                                onClick={() => setIsOpen(false)}
                            >
                                Profit & Loss
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                className="link-style"
                                onClick={() => setIsOpen(false)}
                            >
                                Pricing
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                                className="link-style"
                                onClick={() => setIsOpen(false)}
                            >
                                Contact
                            </NavLink>
                        </li>

                        <li>
                            <button className="text-left font-semibold text-[#06231A]">
                                Login
                            </button>
                        </li>

                        <Btn
                            text="Free Demo"
                            className="mobile-dashboard-btn"
                            onMyClick={handleSignUpClick}
                        />

                    </ul>

                </div>
            </div>

        </header>
    );
};

export default Navbar; 