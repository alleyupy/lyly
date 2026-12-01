import { useState } from "react";
import logoBahari from "../assets/logoBahari.png";

import {
  Home,
  Cloud,
  UsersRound,
  CalendarDays,
  MessageSquare,
  CircleUserRound,
  LogOut,
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";


function JadwalPelatihan() {
  const [month, setMonth] = useState(8); // September
  const [year, setYear] = useState(2025);

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // ============================
  // GANTI BULAN
  // ============================
  const previousMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  // ============================
  // MEMBUAT DATA KALENDER
  // ============================
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPreviousMonth = new Date(year, month, 0).getDate();

  const calendarDays = [];

  // tanggal bulan sebelumnya
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({
      day: daysInPreviousMonth - i,
      currentMonth: false,
    });
  }

  // tanggal bulan sekarang
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({
      day: i,
      currentMonth: true,
    });
  }

  // tanggal bulan berikutnya
  let nextDay = 1;

  while (calendarDays.length < 42) {
    calendarDays.push({
      day: nextDay,
      currentMonth: false,
    });

    nextDay++;
  }

  return (
    <div className="min-h-screen w-full overflow-hidden bg-white">

      {/* =====================================================
          MAIN WRAPPER
      ====================================================== */}
      <div className="relative min-h-screen w-full">


        {/* =====================================================
            SIDEBAR ATAS
        ====================================================== */}
        <aside
          className="
            fixed
            left-[22px]
            top-[97px]
            z-30
            flex
            h-[322px]
            w-[40px]
            flex-col
            items-center
            rounded-[6px]
            bg-[#07586b]
            shadow-[0_2px_4px_rgba(0,0,0,0.25)]
          "
        >

          {/* HOME */}
          <button
            className="
              flex
              h-[64px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <Home size={16} strokeWidth={2.5} />
          </button>


          {/* CLOUD */}
          <button
            className="
              flex
              h-[64px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <Cloud size={17} strokeWidth={2.3} />
          </button>


          {/* USERS */}
          <button
            className="
              flex
              h-[64px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <UsersRound size={17} strokeWidth={2.3} />
          </button>


          {/* CALENDAR */}
          <button
            className="
              flex
              h-[64px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <CalendarDays size={17} strokeWidth={2.3} />
          </button>


          {/* MESSAGE */}
          <button
            className="
              flex
              h-[64px]
              w-full
              items-center
              justify-center
              text-white
              transition
              hover:bg-white/10
            "
          >
            <MessageSquare size={16} strokeWidth={2.3} />
          </button>

        </aside>


        {/* =====================================================
            SIDEBAR BAWAH
        ====================================================== */}
        <aside
          className="
            fixed
            bottom-[27px]
            left-[22px]
            z-30
            flex
            h-[100px]
            w-[40px]
            flex-col
            items-center
            justify-center
            gap-[17px]
            rounded-[6px]
            bg-[#07586b]
            shadow-[0_2px_4px_rgba(0,0,0,0.25)]
          "
        >

          <button
            className="text-white transition hover:scale-105"
          >
            <CircleUserRound
              size={21}
              strokeWidth={2.2}
            />
          </button>

          <button
            className="text-white transition hover:scale-105"
          >
            <LogOut
              size={20}
              strokeWidth={2.2}
            />
          </button>

        </aside>


        {/* =====================================================
            CONTENT
        ====================================================== */}
        <main
          className="
            ml-[80px]
            mr-[22px]
            min-h-screen
          "
        >


          {/* ===================================================
              HEADER
          ==================================================== */}
          <header
            className="
              flex
              h-[82px]
              items-center
              justify-between
            "
          >

            {/* LOGO */}
            <img
              src={logoBahari}
              alt="Bahari Nusantara"
              className="ml-[23px] w-[150px]"
            />


            {/* RIGHT HEADER */}
            <div className="flex items-center gap-[10px]">

              {/* BELL */}
              <button
                className="
                  flex
                  h-[35px]
                  w-[35px]
                  items-center
                  justify-center
                  rounded-full
                  border-[2px]
                  border-[#287887]
                  text-[#287887]
                "
              >
                <Bell
                  size={18}
                  strokeWidth={2.2}
                />
              </button>


              {/* SEARCH */}
              <div
                className="
                  flex
                  h-[32px]
                  w-[147px]
                  items-center
                  rounded-full
                  border-[2px]
                  border-[#287887]
                  bg-white
                "
              >

                <Search
                  size={16}
                  strokeWidth={2.5}
                  className="ml-[8px] text-[#287887]"
                />

                <input
                  type="text"
                  placeholder="Search"
                  className="
                    ml-[6px]
                    w-full
                    bg-transparent
                    pr-[8px]
                    text-[11px]
                    text-[#287887]
                    outline-none
                    placeholder:text-[#9bb3b8]
                  "
                />

              </div>

            </div>

          </header>


          {/* ===================================================
              PAGE TITLE
          ==================================================== */}
          <div
            className="
              flex
              items-center
              justify-between
              px-[20px]
            "
          >

            <h1
              className="
                text-[23px]
                font-bold
                tracking-[-0.4px]
                text-[#111111]
              "
            >
              Jadwal Pelatihan
            </h1>


            {/* BACK BUTTON */}
            <button
              className="
                mr-[66px]
                flex
                h-[32px]
                w-[32px]
                items-center
                justify-center
                rounded-full
                border-[3px]
                border-[#287887]
                text-[#287887]
                transition
                hover:bg-[#287887]
                hover:text-white
              "
            >
              <ChevronLeft
                size={23}
                strokeWidth={3}
              />
            </button>

          </div>


          {/* ===================================================
              MAIN TRAINING PANEL
          ==================================================== */}
          <section
            className="
              mt-[30px]
              h-[382px]
              w-full
              rounded-[16px]
              bg-[#1d5968]
              px-[32px]
              py-[40px]
              shadow-[0_2px_4px_rgba(0,0,0,0.25)]
            "
          >

            <div className="flex h-full w-full gap-[20px]">


              {/* =================================================
                  CALENDAR
              ================================================== */}
              <div
                className="
                  h-[298px]
                  w-[330px]
                  shrink-0
                  rounded-[16px]
                  bg-white
                  px-[25px]
                  pt-[18px]
                  shadow-[0_1px_2px_rgba(0,0,0,0.12)]
                "
              >

                {/* CALENDAR HEADER */}
                <div
                  className="
                    flex
                    h-[31px]
                    items-center
                    justify-between
                  "
                >

                  {/* PREVIOUS */}
                  <button
                    onClick={previousMonth}
                    className="
                      flex
                      h-[25px]
                      w-[25px]
                      items-center
                      justify-center
                      text-[#222222]
                    "
                  >
                    <ChevronLeft
                      size={18}
                      strokeWidth={2.5}
                    />
                  </button>


                  {/* MONTH */}
                  <select
                    value={month}
                    onChange={(e) =>
                      setMonth(Number(e.target.value))
                    }
                    className="
                      h-[29px]
                      w-[94px]
                      rounded-[7px]
                      border
                      border-[#dddddd]
                      bg-white
                      px-[7px]
                      text-[13px]
                      font-medium
                      text-[#333333]
                      outline-none
                    "
                  >
                    {months.map((item, index) => (
                      <option
                        key={item}
                        value={index}
                      >
                        {item}
                      </option>
                    ))}
                  </select>


                  {/* YEAR */}
                  <select
                    value={year}
                    onChange={(e) =>
                      setYear(Number(e.target.value))
                    }
                    className="
                      h-[29px]
                      w-[94px]
                      rounded-[7px]
                      border
                      border-[#dddddd]
                      bg-white
                      px-[7px]
                      text-[13px]
                      font-medium
                      text-[#333333]
                      outline-none
                    "
                  >
                    {[2024, 2025, 2026, 2027].map(
                      (item) => (
                        <option
                          key={item}
                          value={item}
                        >
                          {item}
                        </option>
                      )
                    )}
                  </select>


                  {/* NEXT */}
                  <button
                    onClick={nextMonth}
                    className="
                      flex
                      h-[25px]
                      w-[25px]
                      items-center
                      justify-center
                      text-[#222222]
                    "
                  >
                    <ChevronRight
                      size={18}
                      strokeWidth={2.5}
                    />
                  </button>

                </div>


                {/* =================================================
                    DAYS OF WEEK
                ================================================== */}
                <div
                  className="
                    mt-[17px]
                    grid
                    grid-cols-7
                    text-center
                  "
                >

                  {[
                    "Su",
                    "Mo",
                    "Tu",
                    "We",
                    "Th",
                    "Fr",
                    "Sa",
                  ].map((day) => (
                    <div
                      key={day}
                      className="
                        text-[10px]
                        font-medium
                        text-[#999999]
                      "
                    >
                      {day}
                    </div>
                  ))}

                </div>


                {/* =================================================
                    DATE GRID
                ================================================== */}
                <div
                  className="
                    mt-[7px]
                    grid
                    grid-cols-7
                    grid-rows-6
                    gap-y-[4px]
                  "
                >

                  {calendarDays.map((item, index) => {

                    const isSelected =
                      item.currentMonth &&
                      item.day === 9;

                    const isSecondSelected =
                      item.currentMonth &&
                      item.day === 13;

                    return (
                      <div
                        key={index}
                        className="
                          flex
                          h-[35px]
                          items-center
                          justify-center
                        "
                      >

                        <div
                          className={`
                            flex
                            h-[35px]
                            w-[35px]
                            items-center
                            justify-center
                            rounded-[8px]
                            text-[13px]
                            font-medium
                            transition

                            ${
                              isSelected ||
                              isSecondSelected
                                ? "bg-[#292929] text-white"
                                : item.currentMonth
                                  ? "text-[#333333]"
                                  : "text-[#c7c7c7]"
                            }
                          `}
                        >
                          {item.day}
                        </div>

                      </div>
                    );
                  })}

                </div>

              </div>


              {/* =================================================
                  TRAINING CARDS
              ================================================== */}
              <div
                className="
                  flex
                  flex-1
                  flex-col
                  gap-[16px]
                "
              >


                {/* TRAINING 1 */}
                <TrainingCard
                  title="Pelatihan Pemilihan Ikan"
                  subtitle="Berkualitas"
                  time="10.00 - s/d"
                  location="Balai Nelayan"
                />


                {/* TRAINING 2 */}
                <TrainingCard
                  title="Menentukan Waktu"
                  subtitle="Berlaut Efektif"
                  time="10.00 - s/d"
                  location="Balai Nelayan"
                />

              </div>

            </div>

          </section>

        </main>

      </div>

    </div>
  );
}


/* =============================================================
   TRAINING CARD
============================================================= */

function TrainingCard({
  title,
  subtitle,
  time,
  location,
}) {
  return (
    <div
      className="
        h-[140px]
        w-full
        rounded-[16px]
        border
        border-[#77aab5]
        bg-[#00495d]
        px-[18px]
        py-[17px]
      "
    >

      {/* TITLE */}
      <div>
        <h2
          className="
            text-[12px]
            font-bold
            leading-[15px]
            text-white
          "
        >
          {title}
        </h2>

        <h3
          className="
            text-[12px]
            font-bold
            leading-[15px]
            text-white
          "
        >
          {subtitle}
        </h3>
      </div>


      {/* INFO */}
      <div className="mt-[13px]">

        <p
          className="
            text-[7px]
            font-medium
            leading-[9px]
            text-white
          "
        >
          {time}
        </p>

        <p
          className="
            text-[7px]
            font-medium
            leading-[9px]
            text-white
          "
        >
          {location}
        </p>

      </div>


      {/* BUTTONS */}
      <div
        className="
          mt-[14px]
          flex
          justify-end
          gap-[9px]
        "
      >

        <button
          className="
            h-[16px]
            w-[91px]
            rounded-full
            border
            border-[#a0cbd2]
            bg-[#438093]
            text-[7px]
            font-medium
            text-white
            transition
            hover:bg-[#5797a8]
          "
        >
          Materi
        </button>


        <button
          className="
            h-[16px]
            w-[91px]
            rounded-full
            border
            border-[#a0cbd2]
            bg-[#438093]
            text-[7px]
            font-medium
            text-white
            transition
            hover:bg-[#5797a8]
          "
        >
          Booking
        </button>

      </div>

    </div>
  );
}

export default JadwalPelatihan;