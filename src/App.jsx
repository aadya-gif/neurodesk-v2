import { useState, useEffect } from "react"



import {
  Routes,
  Route
} from "react-router-dom"

import { supabase }
from "./lib/supabase"

import Sidebar from "./components/Sidebar"

import Dashboard from "./pages/Dashboard"
import Tutor from "./pages/Tutor"
import AnalyticsPage from "./pages/AnalyticsPage"
import Auth from "./pages/Auth"

export default function App() {

  // USER AUTH STATE
  const [user, setUser] =
    useState(null)


  // XP STATE
  const [xp, setXp] = useState(() => {

    const savedXP =
      localStorage.getItem("xp")

    return savedXP
      ? JSON.parse(savedXP)
      : 1250

  })


  // SIDEBAR STATE
  const [sidebarOpen, setSidebarOpen] =
    useState(true)


  // SAVE XP
  useEffect(() => {

    localStorage.setItem(
      "xp",
      JSON.stringify(xp)
    )

  }, [xp])


  // AUTH SESSION
  useEffect(() => {

    supabase.auth.getSession()
      .then(({ data: { session } }) => {

        setUser(session?.user ?? null)

      })

    const {
      data: listener
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {

        setUser(session?.user ?? null)

      }
    )

    return () => {

      listener.subscription.unsubscribe()

    }

  }, [])

  useEffect(() => {

  if (!user) return

  async function loadProfile() {

    const { data, error } =
      await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single()

    if (data) {

      setXp(data.xp || 1250)

    }

  }

  loadProfile()

}, [user])


  // IF NOT LOGGED IN
  if (!user) {

    return <Auth />

  }


  return (

    <div
      className="
      flex
      min-h-screen
      bg-[radial-gradient(circle_at_top,#064e3b,#000000_60%)]
      text-white
      "
    >

      {/* SIDEBAR */}
      <Sidebar
        xp={xp}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />


      {/* MAIN CONTENT */}
      <div
        className="
        flex-1
        p-4
        md:p-10
        max-w-7xl
        mx-auto
        w-full
        transition-all
        duration-300
        "
      >

        <Routes>

          {/* DASHBOARD */}
          <Route
            path="/"
            element={
             <Dashboard
  xp={xp}
  setXp={setXp}
  user={user}
/>
            }
          />


          {/* AI TUTOR */}
          <Route
            path="/tutor"
            element={<Tutor />}
          />


          {/* ANALYTICS */}
          <Route
            path="/analytics"
            element={<AnalyticsPage />}
          />

        </Routes>

      </div>

    </div>

  )

}