import { SquareArrowRightEnter } from "lucide-react";
import { CircleUserRound } from "lucide-react";
import logoBahari from "../assets/logoBahari.png";

function Navbar() {
  return (
    <header className="absolute left-1/2 top-10 z-10 w-[calc(100%-105px)] max-w-[1750px] -translate-x-1/2">
      <nav className="flex h-[105px] items-center justify-between rounded-[20px] border border-[#16708b] bg-white px-8 shadow-sm md:px-12">

        {/* LOGO */}
        <div className="flex items-center">
          <div className="leading-none">
            <img
              src={logoBahari}
              alt="Logo Bahari Nusantara"
              className="ml-22 w-[200px]"
            />
          </div>
        </div>

        {/* MENU */}
        <div className="hidden items-center gap-10 md:flex">

          <a
            href="#home"
            className="-translate-x-1 text-[20px] font-medium text-[#075c78] transition hover:text-[#0b89ad]"
          >
            Home Page
          </a>

          <a
            href="#catalog"
            className="translate-x-12 text-[20px] font-medium text-[#075c78] transition hover:text-[#0b89ad]"
          >
            Catalog
          </a>

          <a
            href="#cuaca"
            className="translate-x-18 text-[20px] font-medium text-[#075c78] transition hover:text-[#0b89ad]"
          >
            Cuaca Laut
          </a>

          <a
            href="#about"
            className="translate-x-25 text-[20px] font-medium text-[#075c78] transition hover:text-[#0b89ad]"
          >
            About Us
          </a>

        </div>

        {/* LOGIN & SIGN IN */}
        <div className="flex items-center gap-4">

          {/* LOGIN */}
          <button
            className="flex items-center gap-2 rounded-full border border-[#075c78] bg-white px-5 py-2 text-sm font-medium text-[#075c78] transition hover:bg-[#075c78] hover:text-white"
          >
            <span className="text-base">
              <CircleUserRound size={20} strokeWidth={2} />
            </span>

            Log In
          </button>

          {/* SIGN IN */}
          <button
            className="flex items-center gap-2 rounded-full border border-[#075c78] bg-[#075c78] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#ffffff] hover:text-[#075c78]"
          >
            <span className="text-base">
              <SquareArrowRightEnter size={20} strokeWidth={2} />
            </span>

            Sign In
          </button>

        </div>

      </nav>
    </header>
  );
}

export default navbar;