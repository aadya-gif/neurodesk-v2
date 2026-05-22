import { useEffect } from "react"

import { motion } from "framer-motion"

import { supabase }
from "../lib/supabase"

import StatsCard from "../components/StatsCard"
import TaskSection from "../components/TaskSection"
import Pomodoro from "../components/Pomodoro"
import LevelCard from "../components/LevelCard"
import AchievementCard from "../components/AchievementCard"
import GoalCard from "../components/GoalCard"

export default function Dashboard({
  xp,
  setXp,
  user
}) {

  // SAVE XP TO SUPABASE
  useEffect(() => {

    if (!user) return

    async function saveXP() {

      await supabase
        .from("profiles")
        .update({
          xp
        })
        .eq("id", user.id)

    }

    saveXP()

  }, [xp])


  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 20
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.5
      }}

      className="space-y-10"
    >

      {/* HEADER */}
      <div>

        <h1
          className="
          text-5xl
          font-bold
          text-emerald-400
          drop-shadow-[0_0_20px_rgba(16,185,129,0.7)]
          "
        >

          🏠 Dashboard

        </h1>

        <p className="text-gray-400 mt-3 text-lg">

          Welcome back. Keep pushing your limits.

        </p>

      </div>


      {/* STATS */}
      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-6
        "
      >

        <StatsCard
          title="🔥 Study Streak"
          value="12 Days"
        />

        <StatsCard
          title="⏳ Focus Hours"
          value="48h"
        />

        <StatsCard
          title="🏆 XP Points"
          value={xp.toString()}
        />

      </div>


      {/* MAIN SECTION */}
      <div
        className="
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-6
        "
      >

        <TaskSection setXp={setXp} />

        <Pomodoro />

      </div>


      {/* GOALS */}
      <GoalCard />


      {/* LEVEL */}
      <LevelCard xp={xp} />


      {/* ACHIEVEMENTS */}
      <AchievementCard xp={xp} />

    </motion.div>

  )

}