import nelayanRole from "../assets/nelayan_role.jpeg";
import pembeliRole from "../assets/role_pembeli.jpeg";
import { useNavigate } from "react-router-dom";

function Role() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#00495d] px-6 py-18">

      {/* =========================
          TITLE
      ========================== */}
      <h1 className="text-center text-4xl font-bold text-white md:text-5xl">
        Choose Your Role!
      </h1>


      {/* =========================
          ROLE CARDS
      ========================== */}
      <div className="mt-14 flex flex-col items-center justify-center gap-12 md:flex-row md:gap-28">

        {/* =========================
            NELAYAN
        ========================== */}

        <div
          onClick={() => navigate("/signin/nelayan")}
          className="group relative h-[515px] w-[297px] overflow-hidden rounded-[16px] shadow-[0_5px_8px_rgba(0,0,0,0.35)] transition duration-100 hover:scale-[1.06]"
        >

          {/* IMAGE */}
          <img
            src={nelayanRole}
            alt="Nelayan"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* DARK / TEAL OVERLAY BAGIAN BAWAH */}
          <div className="absolute bottom-0 left-0 h-[42%] w-full bg-gradient-to-t from-[#00566d]/95 via-[#00566d]/70 to-transparent" />

          {/* TEXT */}
          <div className="absolute bottom-11 left-6 text-white">
            <h2 className="text-3xl font-bold">
              Nelayan
            </h2>

            <p className="mt-1 text-[12px] font-medium">
              Pasarkan hasil tangkapan.
            </p>
          </div>

        </div>


        {/* =========================
            PEMBELI
        ========================== */}
        <div
          onClick={() => navigate("/signin/pembeli")}
          className="group relative h-[510px] w-[297px] overflow-hidden rounded-[16px] shadow-[0_5px_8px_rgba(0,0,0,0.35)] transition duration-100 hover:scale-[1.06]"
        >

          {/* IMAGE */}
          <img
            src={pembeliRole}
            alt="Pembeli"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* DARK / TEAL OVERLAY BAGIAN BAWAH */}
          <div className="absolute bottom-0 left-0 h-[42%] w-full bg-gradient-to-t from-[#00566d]/95 via-[#00566d]/70 to-transparent" />

          {/* TEXT */}
          <div className="absolute bottom-11 left-6 text-white">
            <h2 className="text-3xl font-bold">
              Pembeli
            </h2>

            <p className="mt-1 text-[12px] font-medium">
              Temukan hasil laut segar.
            </p>
          </div>

        </div>

      </div>


      {/* =========================
          DESCRIPTION
      ========================== */}
      <div className="mx-auto mt-16 max-w-[1100px] text-center text-[15px] font-medium leading-5 text-white/100">
        <p>
          Pilih peranmu dan jadilah bagian dari perjalanan membangun ekosistem
          kelautan Indonesia yang lebih maju,
          <br className="hidden md:block" />
          berkelanjutan, dan sejahtera.
        </p>
      </div>

    </div>
  );
}

export default Role;