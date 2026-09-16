import React from "react";
import AppIcon from "../../../shared/components/AppIcon";
import Toggler from "../../../shared/components/toogler";

const Footer = () => {
  return (
    <footer className="bg-[#06231a] px-4 sm:px-6 lg:px-8 py-8">

      <div className="max-w-[1200px] mx-auto">

        {/* Top */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 border-b border-[#ffffff1f] pb-8">

          {/* Logo */}
          <div className="w-full lg:max-w-[360px]">

            <div className="flex items-center gap-2">

              <AppIcon className="footer-icon-style" />

              <h2 className="text-white font-bold text-lg">
                TaleemOS
              </h2>

            </div>

            <p className="mt-4 text-sm text-[#ffffff99] leading-7">
              A complete school operating system for private academies
              in DG Khan and across Pakistan — fees, expenses,
              results, attendance and parent communication in one place.
            </p>

          </div>

          {/* Links */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            <div>

              <h3 className="text-sm font-bold text-[#ffffff73] mb-4">
                Product
              </h3>

              <ul className="space-y-3">

                <li className="footer-li-style">Features</li>
                <li className="footer-li-style">Profit & Loss</li>
                <li className="footer-li-style">Pricing</li>
                <li className="footer-li-style">Login</li>

              </ul>

            </div>

            <div>

              <h3 className="text-sm font-bold text-[#ffffff73] mb-4">
                Company
              </h3>

              <ul className="space-y-3">

                <li className="footer-li-style">
                  About Us
                </li>

                <li className="footer-li-style">
                  Privacy Policy
                </li>

                <li className="footer-li-style">
                  Terms of Service
                </li>

              </ul>

            </div>

            <div>

              <h3 className="text-sm font-bold text-[#ffffff73] mb-4">
                Contact
              </h3>

              <ul className="space-y-3">

                <li className="footer-li-style">
                  +92 300 1234567
                </li>

                <li className="footer-li-style">
                  hello@taleemos.pk
                </li>

                <li className="footer-li-style">
                  Block 12, Dera Ghazi Khan, Punjab
                </li>

              </ul>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6">

          <p className="text-xs text-[#ffffff73] text-center sm:text-left">
            © 2026 TaleemOS. All rights reserved.
          </p>

          <Toggler />

        </div>

      </div>

    </footer>
  );
};

export default Footer;