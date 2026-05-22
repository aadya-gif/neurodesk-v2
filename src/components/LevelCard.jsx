export default function LevelCard({ xp }) {

  const level = Math.floor(xp / 100)

  const currentXP = xp % 100

  return (

    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-4">
        🏆 Level System
      </h2>

      <h1 className="text-5xl font-bold text-cyan-400 mb-4">
        Level {level}
      </h1>

      {/* BAR BACKGROUND */}
      <div className="w-full bg-slate-700 h-5 rounded-full">

        {/* PROGRESS */}
        <div
          className="bg-cyan-400 h-5 rounded-full"
          style={{
            width: currentXP + "%"
          }}
        ></div>

      </div>

      <p className="mt-3 text-gray-300">
        {currentXP}/100 XP to next level
      </p>

    </div>

  )

}