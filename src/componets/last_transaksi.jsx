import logoBahari from "../assets/logoBahari.png";
import profile_kh from "../assets/profile_kh.png";

import {
  Home,
  Cloud,
  UsersRound,
  CalendarDays,
  MessageSquare,
  CircleUserRound,
  LogOut,
  Search,
  ChevronLeft,
} from "lucide-react";

function Profile() {
  return (
    <div className="h-screen w-full overflow-hidden bg-white">

      {/* =====================================================
          MAIN WRAPPER
      ====================================================== */}
      <div className="relative flex h-screen w-full">

        {/* =====================================================
            SIDEBAR
        ====================================================== */}
        <aside
          className="
            absolute
            left-[20px]
            top-[103px]
            z-20
            flex
            h-[381px]
            w-[47px]
            flex-col
            items-center
            rounded-[7px]
            bg-[#07586b]
            shadow-[0_2px_4px_rgba(0,0,0,0.25)]
          "
        >

          {/* HOME */}
          <button
            className="
              flex
              h-[63px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <Home size={17} strokeWidth={2.4} />
          </button>

          {/* CLOUD */}
          <button
            className="
              flex
              h-[63px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <Cloud size={18} strokeWidth={2.2} />
          </button>

          {/* USERS */}
          <button
            className="
              flex
              h-[63px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <UsersRound size={18} strokeWidth={2.2} />
          </button>

          {/* CALENDAR */}
          <button
            className="
              flex
              h-[63px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <CalendarDays size={18} strokeWidth={2.2} />
          </button>

          {/* MESSAGE */}
          <button
            className="
              flex
              h-[63px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <MessageSquare size={17} strokeWidth={2.2} />
          </button>

        </aside>


        {/* =====================================================
            BOTTOM SIDEBAR
        ====================================================== */}
        <aside
          className="
            absolute
            bottom-[42px]
            left-[20px]
            z-20
            flex
            h-[118px]
            w-[47px]
            flex-col
            items-center
            justify-center
            gap-[17px]
            rounded-[7px]
            bg-[#07586b]
            shadow-[0_2px_4px_rgba(0,0,0,0.25)]
          "
        >

          {/* PROFILE */}
          <button
            className="
              flex
              items-center
              justify-center
              text-white
              transition
              hover:scale-105
            "
          >
            <CircleUserRound size={22} strokeWidth={2.1} />
          </button>

          {/* LOGOUT */}
          <button
            className="
              flex
              items-center
              justify-center
              text-white
              transition
              hover:scale-105
            "
          >
            <LogOut size={21} strokeWidth={2.1} />
          </button>

        </aside>


        {/* =====================================================
            CONTENT
        ====================================================== */}
        <main className="h-screen w-full pl-[84px] pr-[26px]">

          {/* ===================================================
              TOP BAR
          ==================================================== */}
          <header className="flex h-[90px] items-center">

            {/* LOGO */}
            <div className="flex w-[270px] items-center">

              <img
                src={logoBahari}
                alt="Bahari Nusantara"
                className="ml-[8px] w-[164px]"
              />

            </div>


            {/* SEARCH */}
            <div
              className="
                ml-[21px]
                flex
                h-[40px]
                w-[371px]
                items-center
                rounded-full
                border-[2px]
                border-[#287887]
                bg-white
              "
            >

              <Search
                size={20}
                strokeWidth={2.5}
                className="ml-[12px] text-[#287887]"
              />

              <input
                type="text"
                placeholder="Search"
                className="
                  ml-[7px]
                  w-full
                  bg-transparent
                  pr-[14px]
                  text-[15px]
                  font-medium
                  text-[#287887]
                  outline-none
                  placeholder:text-[#9bb3b8]
                "
              />

            </div>

          </header>


          {/* ===================================================
              PROFILE / TRANSACTION CARD
          ==================================================== */}
          <section
            className="
              mt-0
              h-[560px]
              w-full
              max-w-[842px]
              rounded-[18px]
              bg-[#1d5968]
              px-[38px]
              pt-[21px]
              shadow-[0_2px_4px_rgba(0,0,0,0.25)]
            "
          >

            {/* =================================================
                CARD HEADER
            ================================================== */}
            <div className="flex h-[52px] items-center">

              {/* ICON + TITLE */}
              <div className="flex items-center">

                <UsersRound
                  size={31}
                  strokeWidth={2.7}
                  className="text-white"
                />

                <h1
                  className="
                    ml-[18px]
                    text-[14px]
                    font-bold
                    tracking-[-0.2px]
                    text-white
                  "
                >
                  Last Transaction
                </h1>

              </div>


              {/* BACK / CHEVRON */}
              <button
                className="
                  ml-auto
                  flex
                  h-[39px]
                  w-[39px]
                  items-center
                  justify-center
                  rounded-full
                  border-[3px]
                  border-white
                  text-white
                  transition
                  hover:bg-white/10
                "
              >
                <ChevronLeft
                  size={28}
                  strokeWidth={3}
                />
              </button>

            </div>


            {/* =================================================
                TRANSACTION LIST
            ================================================== */}
            <div className="mt-[5px] flex flex-col gap-[16px]">

              {/* TRANSACTION 1 */}
              <Transaction />

              {/* TRANSACTION 2 */}
              <Transaction />

              {/* TRANSACTION 3 */}
              <Transaction />

              {/* TRANSACTION 4 */}
              <Transaction />

              {/* TRANSACTION 5 */}
              <Transaction />

            </div>

          </section>

        </main>

      </div>

    </div>
  );
}


/* =============================================================
   TRANSACTION COMPONENT
============================================================= */

function Transaction() {
  return (
    <div
      className="
        flex
        h-[76px]
        w-full
        items-center
        rounded-[16px]
        border
        border-[#9bc6cf]
        bg-[#00495d]
        px-[29px]
        shadow-[0_2px_3px_rgba(0,0,0,0.15)]
      "
    >

      {/* =======================================================
          PROFILE
      ======================================================== */}
      <div className="flex w-[267px] items-center">

        <img
          src={profile_kh}
          alt="Profile"
          className="
            h-[47px]
            w-[47px]
            rounded-full
            border
            border-white/70
            object-cover
          "
        />

        <div className="ml-[20px]">

          <p
            className="
              text-[11px]
              font-bold
              leading-none
              text-white
            "
          >
            Alan Walker
          </p>

          <p
            className="
              mt-[5px]
              text-[10px]
              font-semibold
              leading-none
              text-white
            "
          >
            03 April 2026
          </p>

        </div>

      </div>


      {/* =======================================================
          STATUS
      ======================================================== */}
      <div className="flex w-[123px] justify-center">

        <span
          className="
            flex
            h-[19px]
            w-[124px]
            items-center
            justify-center
            rounded-full
            border
            border-[#8ed5c4]
            bg-[#258e77]
            text-[9px]
            font-bold
            text-white
          "
        >
          Berhasil
        </span>

      </div>


      {/* =======================================================
          NOMINAL
      ======================================================== */}
      <div className="ml-auto flex w-[180px] justify-end">

        <span
          className="
            text-[13px]
            font-bold
            text-[#43f08e]
          "
        >
          +Rp. 300.000
        </span>

      </div>


      {/* =======================================================
          INPUT BUKTI
      ======================================================== */}
      <button
        className="
          ml-[18px]
          h-[21px]
          w-[108px]
          rounded-full
          border
          border-[#a4d2da]
          bg-[#438093]
          text-[9px]
          font-medium
          text-white
          transition
          hover:bg-[#5797a8]
        "
      >
        Input Bukti
      </button>

    </div>
  );
}

export default Profile;