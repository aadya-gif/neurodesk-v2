import {
  Link,
  useLocation
} from "react-router-dom"

import nova from "../assets/image.png"

export default function Sidebar({
  xp,
  sidebarOpen,
  setSidebarOpen
}) {

  const location = useLocation()

  let novaMessage = ""

  if (xp >= 2000) {

    novaMessage =
      "You're becoming unstoppable 🔥"

  }

  else if (xp >= 1500) {

    novaMessage =
      "Nova is impressed by your consistency."

  }

  else if (xp >= 1000) {

    novaMessage =
      "Your progress is looking solid."

  }

  else if (xp >= 500) {

    novaMessage =
      "Keep grinding. You're improving daily."

  }

  else {

    novaMessage =
      "Every expert was once a beginner."

  }

  return (

    <div
      className={`
      relative
      ${sidebarOpen ? "w-56" : "w-20"}
      min-h-screen
      bg-black/40
      backdrop-blur-xl
      border-r border-emerald-400/10
      shadow-[4px_0_30px_rgba(16,185,129,0.15)]
      p-6
      flex
      flex-col
      transition-all
      duration-300
      `}
    >

      {/* TOGGLE BUTTON */}
      <button

        onClick={() =>
          setSidebarOpen(!sidebarOpen)
        }

        className="
absolute
top-6
-right-4
w-10
h-10
rounded-full
bg-emerald-500
hover:bg-emerald-400
text-black
font-bold
flex
items-center
justify-center
cursor-pointer
shadow-[0_0_20px_rgba(16,185,129,0.5)]
z-[9999]
transition-all
duration-300
"
      >

       {sidebarOpen ? "◀" : "▶"}

      </button>


      {/* GLOWING DIVIDER */}
      <div
        className="
        absolute
        top-0
        right-0
        w-[1px]
        h-full
        bg-gradient-to-b
        from-transparent
        via-emerald-400/40
        to-transparent
        "
      />


      {/* LOGO */}
      {sidebarOpen ? (

        <h1
          className="
          text-3xl
          font-bold
          text-emerald-400
          mb-12
          drop-shadow-[0_0_20px_rgba(16,185,129,0.8)]
          transition-all
          duration-300
          "
        >

          ✦ NeuroDesk

        </h1>

      ) : (

        <h1
          className="
          text-3xl
          font-bold
          text-emerald-400
          mb-12
          text-center
          "
        >

          ✦

        </h1>

      )}


      {/* NAVIGATION */}
      <nav className="flex flex-col gap-5">

        {/* DASHBOARD */}
        <Link
          to="/"

          className={`
          p-3
          rounded-xl
          transition-all
          duration-300
          text-gray-200
          hover:bg-emerald-500/10
          hover:translate-x-1

          ${!sidebarOpen ? "text-center" : ""}

          ${location.pathname === "/"
          ? "bg-emerald-500/20 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          : ""
          }
          `}
        >

          {sidebarOpen ? (
            "🏠 Dashboard"
          ) : (
            "🏠"
          )}

        </Link>


        {/* AI TUTOR */}
        <Link
          to="/tutor"

          className={`
          p-3
          rounded-xl
          transition-all
          duration-300
          text-gray-200
          hover:bg-emerald-500/10
          hover:translate-x-1

          ${!sidebarOpen ? "text-center" : ""}

          ${location.pathname === "/tutor"
          ? "bg-emerald-500/20 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          : ""
          }
          `}
        >

          {sidebarOpen ? (
            "📄 AI Tutor"
          ) : (
            "📄"
          )}

        </Link>


        {/* ANALYTICS */}
        <Link
          to="/analytics"

          className={`
          p-3
          rounded-xl
          transition-all
          duration-300
          text-gray-200
          hover:bg-emerald-500/10
          hover:translate-x-1

          ${!sidebarOpen ? "text-center" : ""}

          ${location.pathname === "/analytics"
          ? "bg-emerald-500/20 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          : ""
          }
          `}
        >

          {sidebarOpen ? (
            "📈 Analytics"
          ) : (
            "📈"
          )}

        </Link>

      </nav>


      {/* NOVA AI CARD */}
      {sidebarOpen && (

        <div
          className="
          mt-auto
          bg-black/30
          border border-emerald-400/10
          rounded-2xl
          p-4
          text-center
          shadow-[0_0_25px_rgba(16,185,129,0.08)]
          "
        >

          <img
            src={nova}
            alt="Nova AI"
            className="
            w-28
            mx-auto
            drop-shadow-[0_0_20px_rgba(16,185,129,0.7)]
            animate-pulse
            "
          />

          <h2
            className="
            text-xl
            font-bold
            text-emerald-400
            mt-3
            "
          >

            Nova AI

          </h2>

          <p className="text-sm text-gray-300 mt-2 leading-relaxed">

            {novaMessage}

          </p>

          {xp >= 1500 && (

            <p
              className="
              text-emerald-300
              text-xs
              mt-3
              animate-pulse
              "
            >

              ⚡ Level Up Incoming

            </p>

          )}

          <button
  onClick={() =>
    supabase.auth.signOut()
  }
>
  Logout
</button>

        </div>

      )}

    </div>

  )

}