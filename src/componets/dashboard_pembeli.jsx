import logoBahari from "../assets/logoBahari.png";
import profile_kh from "../assets/profile_kh.jpg";

import {
  Home,
  Cloud,
  UsersRound,
  CalendarDays,
  MessageSquare,
  CircleUserRound,
  Search,
  Bell,
  Eye,
  WalletMinimal,
  Package,
  Truck,
  PlusSquare,
  CalendarCheck2,
  Droplets,
  CloudSun,
  ArrowRight,
} from "lucide-react";

function DashboardPembeli() {
  return (
    <div className="h-screen w-full overflow-hidden bg-white">

      {/* =====================================================
          MAIN
      ====================================================== */}
      <div className="relative h-full w-full">


        {/* =====================================================
            LOGO
        ====================================================== */}
        <img
          src={logoBahari}
          alt="Bahari Nusantara"
          className="
            absolute
            left-[47px]
            top-[25px]
            z-20
            w-[174px]
          "
        />


        {/* =====================================================
            TOP RIGHT
        ====================================================== */}
        <div
          className="
            absolute
            right-[43px]
            top-[47px]
            z-200
            flex
            items-center
            gap-[30px]
          "
        >

          {/* NOTIFICATION */}
          <button
            className="
              flex
              h-[39px]
              w-[39px]
              items-center
              justify-center
              rounded-full
              border-[2px]
              border-[#267887]
              text-[#267887]
            "
          >
            <Bell
              size={19}
              strokeWidth={2.4}
            />
          </button>


          {/* SEARCH */}
          <div
            className="
              flex
              h-[39px]
              w-[184px]
              items-center
              rounded-full
              border-[2px]
              border-[#267887]
              bg-white
            "
          >
            <Search
              size={18}
              strokeWidth={2.4}
              className="ml-[10px] text-[#267887]"
            />

            <input
              type="text"
              placeholder="Search"
              className="
                ml-[7px]
                w-full
                bg-transparent
                pr-[10px]
                text-[13px]
                text-[#267887]
                outline-none
                placeholder:text-[#9db3b8]
              "
            />
          </div>

        </div>


        {/* =====================================================
            LEFT SIDEBAR
        ====================================================== */}
        <aside
          className="
            absolute
            left-[33px]
            top-[119px]
            z-20
            flex
            h-[408px]
            w-[50px]
            flex-col
            items-center
            rounded-[7px]
            bg-[#07586b]
            shadow-[0_2px_4px_rgba(0,0,0,0.28)]
          "
        >

          {/* HOME */}
          <button
            className="
              flex
              h-[70px]
              w-full
              items-center
              justify-center
              text-white
            "
          >
            <Home
              size={18}
              strokeWidth={2.5}
              fill="white"
            />
          </button>


          {/* CLOUD */}
          <button
            className="
              flex
              h-[70px]
              w-full
              items-center
              justify-center
              text-white
            "
          >
            <Cloud
              size={20}
              strokeWidth={2.3}
              fill="white"
            />
          </button>


          {/* USERS */}
          <button
            className="
              flex
              h-[70px]
              w-full
              items-center
              justify-center
              text-white
            "
          >
            <UsersRound
              size={19}
              strokeWidth={2.4}
              fill="white"
            />
          </button>


          {/* CALENDAR */}
          <button
            className="
              flex
              h-[70px]
              w-full
              items-center
              justify-center
              text-white
            "
          >
            <CalendarDays
              size={19}
              strokeWidth={2.3}
            />
          </button>


          {/* MESSAGE */}
          <button
            className="
              flex
              h-[70px]
              w-full
              items-center
              justify-center
              text-white
            "
          >
            <MessageSquare
              size={18}
              strokeWidth={2.2}
            />
          </button>

        </aside>


        {/* =====================================================
            BOTTOM PROFILE SIDEBAR
        ====================================================== */}
        <aside
          className="
            absolute
            bottom-[37px]
            left-[33px]
            z-20
            flex
            h-[126px]
            w-[50px]
            flex-col
            items-center
            justify-center
            gap-[22px]
            rounded-[7px]
            bg-[#07586b]
            shadow-[0_2px_4px_rgba(0,0,0,0.28)]
          "
        >

          <button className="text-white">
            <CircleUserRound
              size={24}
              strokeWidth={2.2}
            />
          </button>


          <button className="text-white">
            <LogOutIcon />
          </button>

        </aside>


        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}
        <main
          className="
            absolute
            left-[108px]
            top-[122px]
            right-[52px]
            bottom-[35px]
          "
        >

          {/* ===================================================
              GREETING + WEATHER
          ==================================================== */}
          <div className="relative flex h-[66px] items-start">

            {/* GREETING */}
            <div>

              <h1
                className="
                  text-[29px]
                  font-bold
                  leading-[30px]
                  tracking-[-0.7px]
                  text-[#111111]
                "
              >
                Hallo,
                <span className="text-[#126b85]">
                  {" "}Alia Putri
                </span>
              </h1>

              <p
                className="
                  mt-[1px]
                  text-[11px]
                  font-medium
                  text-[#222222]
                "
              >
                View and control your finance here!
              </p>

            </div>


            {/* =================================================
                WEATHER CARD
            ================================================== */}
            <div
              className="
                absolute
                left-[228px]
                top-[2px]
                flex
                h-[57px]
                w-[186px]
                items-center
                rounded-[17px]
                bg-[#1d5968]
                px-[11px]
                shadow-[0_2px_4px_rgba(0,0,0,0.22)]
              "
            >

              {/* WEATHER ICON */}
              <div
                className="
                  flex
                  h-[39px]
                  w-[39px]
                  items-center
                  justify-center
                  rounded-full
                  bg-[#edf4f6]
                "
              >
                <CloudSun
                  size={25}
                  strokeWidth={1.7}
                  className="text-[#efb742]"
                />
              </div>


              {/* TEMPERATURE */}
              <div className="ml-[10px]">

                <p
                  className="
                    text-[12px]
                    font-medium
                    leading-[13px]
                    text-white
                  "
                >
                  27°C
                </p>

                <p
                  className="
                    mt-[1px]
                    text-[8px]
                    font-medium
                    leading-[10px]
                    text-white/90
                  "
                >
                  Sunny
                </p>

              </div>


              {/* HUMIDITY */}
              <div className="ml-auto flex items-center gap-[5px]">

                <Droplets
                  size={23}
                  strokeWidth={1.5}
                  className="text-white/65"
                />

                <div>

                  <p
                    className="
                      text-[8px]
                      font-medium
                      leading-[9px]
                      text-white/80
                    "
                  >
                    Lembab
                  </p>

                  <p
                    className="
                      text-[7px]
                      leading-[9px]
                      text-white/55
                    "
                  >
                    80%
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* ===================================================
              TWO COLUMN CONTENT
          ==================================================== */}
          <div
            className="
              mt-[0px]
              grid
              grid-cols-[415px_1fr]
              gap-[31px]
            "
          >


            {/* =================================================
                LEFT COLUMN
            ================================================== */}
            <div className="flex flex-col gap-[15px]">


              {/* =================================================
                  BALANCE
              ================================================== */}
              <section
                className="
                  h-[200px]
                  w-[600px]
                  rounded-[17px]
                  translate-x-[15px]
                  translate-y-[-1px]
                  bg-[#1d5968]
                  px-[40px]
                  pt-[20px]
                  shadow-[0_2px_4px_rgba(0,0,0,0.25)]
                "
              >

                {/* BALANCE TITLE */}
                <div className="flex items-center gap-[8px]">

                  <WalletMinimal
                    size={15}
                    strokeWidth={2}
                    className="text-white"
                  />

                  <span
                    className="
                      text-[13px]
                      font-medium
                      text-white
                    "
                  >
                    Balance
                  </span>

                </div>


                {/* AMOUNT */}
                <div className="mt-[3px] flex items-center">

                  <h2
                    className="
                      text-[26px]
                      font-bold
                      leading-[28px]
                      text-white
                    "
                  >
                    Rp. 4.000.000,-
                  </h2>

                  <Eye
                    size={17}
                    strokeWidth={2}
                    className="ml-[12px] text-white"
                  />

                </div>


                {/* TOTAL */}
                <p
                  className="
                    mt-[2px]
                    text-[9px]
                    font-medium
                    text-white
                  "
                >
                  Total Amount.
                </p>


                {/* ID */}
                <p
                  className="
                    mt-[5px]
                    text-right
                    text-[8px]
                    font-medium
                    text-white
                  "
                >
                  ID : 1023488687
                </p>

              </section>


              {/* =================================================
                  LAST TRANSACTION
              ================================================== */}
              <section
                className="
                  h-[480px]
                  w-[580px]
                  rounded-[17px]
                  bg-[#1d5968]
                  px-[18px]
                  pt-[19px]
                  shadow-[0_2px_4px_rgba(0,0,0,0.25)]
                "
              >

                <div className="px-[12px]">

                  <p
                    className="
                      text-[40px]
                      mt-[20px]
                      font-normal
                      leading-[17px]
                      text-white
                    "
                  >
                    Last
                  </p>

                  <p
                    className="
                      text-[40px]
                       mx-[-1px]
                        mt-[20px]
                      font-normal
                      leading-[17px]
                      text-white
                    "
                  >
                    Transaction
                  </p>

                </div>


                {/* TRANSACTION 1 */}
                <Transaction
                  name="Alan Walker"
                  date="03 April 2026"
                  amount="+Rp. 300.000"
                />


                {/* TRANSACTION 2 */}
                <Transaction
                  name="The Weeknd"
                  date="02 April 2026"
                  amount="+Rp. 250.000"
                />


                {/* TRANSACTION 3 */}
                <Transaction
                  name="Ariana Grande"
                  date="01 April 2026"
                  amount="+Rp. 150.000"
                />

              </section>

            </div>


            {/* =================================================
                RIGHT COLUMN
            ================================================== */}
            <div className="flex flex-col gap-[10px]">


              {/* =================================================
                  STOCK
              ================================================== */}
              <section
                className="
                  h-[380px]
                   w-[1100px]
                    translate-x-[180px]
                    -translate-y-[50px]
                  rounded-[17px]
                  bg-[#1d5968]
                  px-[22px]
                  pt-[47px]
                  shadow-[0_2px_4px_rgba(0,0,0,0.25)]
                "
              >

                {/* STOCK ITEMS */}
                <div className="flex items-start justify-between px-[22px]">

                  {/* STOCK */}
                  <StockItem
                    icon={<Package size={34} strokeWidth={1.5} />}
                    number="59"
                    label="STOCK"
                  />


                  {/* DELIVERY */}
                  <StockItem
                    icon={<Truck size={36} strokeWidth={1.5} />}
                    number="5"
                    label="On Delivery"
                  />


                  {/* ADD STOCK */}
                  <StockItem
                    icon={
                      <PlusSquare
                        size={34}
                        strokeWidth={1.5}
                      />
                    }
                    number=""
                    label="Tambah Stock"
                  />

                </div>


                {/* CHECK STOCK BUTTON */}
                <button
                  className="
                    mt-[28px]
                    h-[40px]
                    w-full
                    rounded-full
                    border
                    border-[#9cc8d0]
                    bg-[#00495d]
                    text-[12px]
                    font-bold
                    text-white
                    transition
                    hover:bg-[#07586b]
                  "
                >
                  CEK STOCK BARANG
                </button>

              </section>


              {/* =================================================
                  AGENDA
              ================================================== */}
              <section
                className="
                  h-[360px]
                   w-[1100px]
                  translate-x-[180px]
                    -translate-y-[50px]
                  rounded-[17px]
                  bg-[#1d5968]
                  px-[34px]
                  pt-[22px]
                  shadow-[0_2px_4px_rgba(0,0,0,0.25)]
                  
                "
              >

                {/* AGENDA HEADER */}
                <div className="flex items-center gap-[9px] w-[300px]">

                  <h2
                    className="
                      text-[25px]
                      font-normal
                      text-white
                    "
                  >
                    Agenda
                  </h2>

                  <CalendarCheck2
                    size={23}
                    strokeWidth={2}
                    className="text-white"
                  />

                </div>


                {/* AGENDA 1 */}
                <AgendaItem
                  day="28"
                  month="NOV"
                  title="Pelatihan Keselamatan"
                  subtitle="Melaut"
                  time="10.00 - s/d"
                  location="Balai Nelayan"
                />


                {/* AGENDA 2 */}
                <AgendaItem
                  day="3"
                  month="DES"
                  title="Sosialisasi Cuaca &"
                  subtitle="Gelombang"
                  time="10.00 - s/d"
                  location="Kantor Kelurahan"
                />


                {/* SEE ALL */}
                <div className="mt-[30px] flex justify-end">

                  <button
                    className="
                      flex
                      items-center
                      text-[25px]
                      translate-y-[20px]
                      font-bold
                      text-white
                    "
                  >
                    Lihat Semua Agenda
                    <ArrowRight
                      size={30}
                      strokeWidth={3}
                      className="ml-[4px] translate-y-[3px]"
                    />
                  </button>

                </div>

              </section>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}


/* =============================================================
   TRANSACTION COMPONENT
============================================================= */

function Transaction({
  name,
  date,
  amount,
}) {
  return (
    <div
      className="
        mx-[15px]
        mt-[11px]
        translate-y-[30px]
        flex
        h-[100px]
        items-center
        rounded-[17px]
        border
        border-[#82b2bd]
        bg-[#00495d]
        px-[9px]
      "
    >

      {/* PROFILE */}
      <img
        src={profile_kh}
        alt={name}
        className="
          h-[70px]
          w-[70px]
          shrink-0
          rounded-full
          border-3
          border-white/70
          object-cover
        "
      />


      {/* NAME + DATE */}
      <div className="ml-[28px]">

        <p
          className="
            text-[25px]
            translate-y-[-2px]
            font-normal
            leading-[12px]
            text-white
          "
        >
          {name}
        </p>

        <p
          className="
            text-[20px]
            translate-y-[10px]
            font-normal
            leading-[12px]
            text-white
          "
        >
          {date}
        </p>

      </div>


      {/* AMOUNT */}
      <p
        className="
          ml-auto
          mr-[6px]
          text-[23px]
          font-semi bold
          text-[#43f08e]
        "
      >
        {amount}
      </p>

    </div>
  );
}


/* =============================================================
   STOCK ITEM
============================================================= */

function StockItem({
  icon,
  number,
  label,
}) {
  return (
    <div
      className="
        flex
        min-w-[92px]
        items-center
        justify-center
        gap-[10px]
      "
    >

      <div className="text-white">
        {icon}
      </div>

      <div>

        {number && (
          <p
            className="
              text-[15px]
              font-medium
              leading-[18px]
              text-white
            "
          >
            {number}
          </p>
        )}

        <p
          className="
            whitespace-nowrap
            text-[13px]
            font-bold
            leading-[17px]
            text-white
          "
        >
          {label}
        </p>

      </div>

    </div>
  );
}


/* =============================================================
   AGENDA ITEM
============================================================= */

function AgendaItem({
  day,
  month,
  title,
  subtitle,
  time,
  location,
}) {
  return (
    <div className="mt-[10px] flex items-center">

      {/* DATE BOX */}
      <div
        className="
          flex
          h-[120px]
          w-[90px]
          shrink-0
          flex-col
          items-center
          justify-center
          rounded-[18px]
          border-3
          border-[#87b5bf]
          bg-[#00495d]
        "
      >

        <p
          className="
            text-[45px]
            font-medium
            leading-[35px]
            -translate-y-[7px]
            text-white
          "
        >
          {day}
        </p>

        <p
          className="
            mt-[6px]
            text-[17px]
            font-normal
            text-white
          "
        >
          {month}
        </p>

      </div>


      {/* DETAIL */}
    <div className="ml-[35px] flex flex-col gap-[10px]">

  <p
    className="
      text-[28px]
      font-bold
      leading-[22px]
      text-white
      w-[300px]
    "
      >
    {title}
             </p>

        <p
          className="
            text-[28px]
            font-bold
            leading-[17px]
            text-white
          "
        >
          {subtitle}
        </p>

        <div className="mt-[7px]">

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

      </div>

    </div>
  );
}


/* =============================================================
   LOGOUT ICON
============================================================= */

function LogOutIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M16 17L21 12L16 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M21 12H9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default DashboardPembeli;