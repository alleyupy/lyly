import logoBahari from "../assets/logoBahari.png";
import signInBg from "../assets/signin.jpeg";
import { useNavigate } from "react-router-dom";

function LoginPembeli() {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${signInBg})`,
        backgroundSize: "100% 200%",
      }}
    >

      {/* LOGO */}
      <div className="absolute left-[48px] top-[24px] z-200">
        <img
          src={logoBahari}
          alt="Bahari Nusantara"
          className="w-[300px]"
        />
      </div>

      {/* MAIN */}
      <main className="relative z-10 flex min-h-screen w-full items-center justify-center px-[66px]">

        {/* LOGIN CARD */}
        <div
          className="
            flex
            h-[700px]
            w-[530px]
            flex-col
            translate-x-100
            rounded-[18px]
            border
            border-white/50
            bg-[#00495d]/90
            px-[60px]
            py-[84px]
            shadow-[0_8px_25px_rgba(0,0,0,0.25)]
          "
        >

          {/* TITLE */}
          <div className="text-center">

            <h1 className="text-[23px] font-bold leading-tight text-white">
              Halo, Pembeli!
            </h1>

            <p className="mt-[8px] text-[11px] font-medium text-white/75">
              Masuk dan lanjutkan perjalananmu bersama komunitas bahari.
            </p>

          </div>

          {/* FORM */}
          <form className="mt-[43px]">

            {/* EMAIL */}
            <div>
              <label className="mb-[7px] block text-[14px] font-medium text-white">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  h-[35px]
                  w-full
                  rounded-full
                  border
                  border-white/10
                  bg-white/10
                  px-[14px]
                  text-[11px]
                  text-white
                  outline-none
                  placeholder:text-white/30
                  focus:border-white/40
                  focus:bg-white/15
                "
              />
            </div>

            {/* PASSWORD */}
            <div className="mt-[14px]">
              <label className="mb-[7px] block text-[14px] font-medium text-white">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="
                  h-[35px]
                  w-full
                  rounded-full
                  border
                  border-white/10
                  bg-white/10
                  px-[14px]
                  text-[11px]
                  text-white
                  outline-none
                  placeholder:text-white/30
                  focus:border-white/40
                  focus:bg-white/15
                "
              />
            </div>

            {/* REMEMBER ME */}
            <div className="mt-[13px] flex items-center gap-[8px]">

              <input
                type="checkbox"
                id="remember"
                className="
                  h-[16px]
                  w-[16px]
                  cursor-pointer
                  appearance-none
                  rounded-[4px]
                  border
                  border-white/70
                  bg-transparent
                  checked:bg-white
                "
              />

              <label
                htmlFor="remember"
                className="cursor-pointer text-[9px] font-medium text-white"
              >
                Remember Me
              </label>

            </div>

            {/* BUTTON */}
            <button
               type="button"
                onClick={() => navigate("/dashboard/pembeli")}
              className="
                mt-[21px]
                h-[51px]
                w-full
                rounded-full
                bg-white
                text-[14px]
                font-bold
                text-[#111111]
                shadow-sm
                transition
                duration-200
                hover:scale-[1.01]
                hover:bg-[#f2f2f2]
              "
            >
              Login
            </button>

            {/* FORGOT PASSWORD */}
            <div className="mt-[30px] text-center">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="
                  text-[10px]
                  font-medium
                  text-[#0b89ad]
                  transition
                  hover:text-white
                "
              >
                Forgot Password?
              </button>
            </div>

          </form>

        </div>
      </main>

    </div>
  );
}

export default LoginPembeli;