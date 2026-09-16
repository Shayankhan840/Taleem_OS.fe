
import Toggle from "../../../shared/components/toogler";
import AppIcon from "../../../shared/components/AppIcon";

const authNavbar = () => {
    return (
        <header className="w-full border-b border-[#d9e2dd] bg-white">
            <div className="mx-auto flex h-[67px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8 ">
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
            </div>
        </header>

    );
};

export default authNavbar;  