import oceanlg from "./assets/oceanlg.png";
import { SquareArrowRightEnter } from "lucide-react";
import { CircleUserRound, LogIn } from "lucide-react";
import logoBahari from './assets/logoBahari.png';
import SignIn from "./componets/role_singin.jsx";
import Login from "./componets/role_login.jsx";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import LoginNelayan from "./componets/login_nelayan.jsx";
import LoginPembeli from "./componets/login_pembeli.jsx";
import SignInNelayan from "./componets/signin_nelayan.jsx";
import SignInPembeli from "./componets/signin_pembeli.jsx";
import DashboardPembeli from "./componets/dashboard_pembeli.jsx";
import JadwalPelatihan from "./componets/jadwal_pelatihan.jsx";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${oceanlg})` }}
    >

      {/* ========================= 
          NAVBAR
      ========================== */}
      <header className="absolute left-1/2 top-20 z-10 w-[calc(100%-105px)] max-w-[1750px] -translate-x-1/2">
        <nav className="flex h-[105px] items-center justify-between rounded-[25px] border-3 border-[#16708b] bg-white px-8 shadow-sm md:px-12">

          {/* LOGO */}
          <div className="flex items-center">
            <div className="leading-none">
              <img
                src={logoBahari}
                alt="Logo Bahari Nusantara"
                className="ml-10 w-[250px]"
              />
            </div>
          </div>

          {/* MENU */}
          <div className="hidden items-center gap-10 md:flex">

            <a
              href="#home"
              className="translate-x-15 text-[23px] font-semibold text-[#075c78] transition hover:text-[#0b89ad]"
            >
              Home Page
            </a>

            <a
              href="#catalog"
              className="translate-x-25 text-[23px] font-semibold text-[#075c78] transition hover:text-[#0b89ad]"
            >
              Catalog
            </a>

            <a
              href="#cuaca"
              className="translate-x-35 text-[23px] font-semibold text-[#075c78] transition hover:text-[#0b89ad]"
            >
              Cuaca Laut
            </a>

            <a
              href="#about"
              className="translate-x-45 text-[23px] font-semibold text-[#075c78] transition hover:text-[#0b89ad]"
            >
              About Us
            </a>

          </div>

          {/* LOGIN & SIGN IN */}
          <div className="flex items-center gap-4">

            {/* LOGIN */}
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 rounded-full border border-[#075c78] bg-white px-5 py-2 text-sm font-medium text-[#075c78] transition hover:bg-[#075c78] hover:text-white"
            >
              <span className="text-base">
                <CircleUserRound size={20} strokeWidth={2} />
              </span>

              Log In
            </button>

            {/* SIGN IN */}
            <button
              onClick={() => navigate("/signin")}
              className="flex items-center gap-2 rounded-full border border-[#075c78] bg-[#075c78] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#ffffff] hover:text-[#075c78]"
            >
              <span className="text-base">
                <SquareArrowRightEnter
                  size={20}
                  strokeWidth={2}
                />
              </span>

              Sign In
            </button>

          </div>

        </nav>
      </header>


      {/* =========================
          HERO SECTION
      ========================== */}
      <main
        id="home"
        className="flex min-h-screen w-full items-start justify-start px-6 pt-95 md:px-22"
      >

        <section className="flex w-full max-w-[1000px] flex-col items-start text-left">

          {/* TITLE */}
          <h1 className="text-left text-4xl font-semibold tracking-tight text-[#ffffff] drop-shadow-[3px_3px_2px_rgba(0,0,0,0.3)] md:text-5xl">
            FROM OCEAN, WE 
            <br />
            MAKE STORIES
          </h1>

          {/* SUBTITLE */}
          <p className="mt-3 text-lg font-medium text-[#ffffff] drop-shadow-[3px_3px_2px_rgba(0,0,0,0.3)] md:text-xl">
            Connecting the ocean, people, and endless opportunities
          </p>

          {/* JOIN US BUTTON */}
          <button
            className="mt-7 rounded-lg bg-white px-10 py-2.5 text-sm font-bold text-[#126b85] shadow-md transition hover:scale-105 hover:bg-[#126b85] hover:text-white"
          >
            JOIN US !
          </button>

        </section>

      </main>


      {/* =========================
          TEMPORARY MOBILE MENU
      ========================== */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-slate-400 md:hidden">
        Menu
      </div>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LANDING PAGE */}
        <Route path="/" element={<Home />} />

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />
        <Route path="/login/nelayan" element={<LoginNelayan />} />
        <Route path="/login/pembeli" element={<LoginPembeli />} />

        {/* SIGN IN */}
        <Route path="/signin" element={<SignIn />} />

        {/* ROLE SIGN IN */}
        <Route path="/signin/role" element={<SignIn />} />

        {/* SIGN IN NELAYAN */}
        <Route path="/signin/nelayan" element={<SignInNelayan />} />

        {/* SIGN IN PEMBELI */}
        <Route path="/signin/pembeli" element={<SignInPembeli />} />

          {/* JADWAL PELATIHAN */}
        <Route path="/calendar" element={<JadwalPelatihan />} />

        <Route path="/dashboard/pembeli" element={<DashboardPembeli />} />

        

      </Routes>
    </BrowserRouter>
  );
}

export default App;