export default function AchievementCard({ xp }) {

  const achievements = []

  if(xp >= 100){
    achievements.push("🚀 First Milestone")
  }

  if(xp >= 300){
    achievements.push("🔥 Productivity Beast")
  }

  if(xp >= 500){
    achievements.push("🧠 Deep Focus Master")
  }

  return (

    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-5">
        🏅 Achievements
      </h2>

      <div className="space-y-3">

        {achievements.length === 0 ? (

          <p className="text-gray-400">
            No achievements unlocked yet
          </p>

        ) : (

          achievements.map((achievement, index) => (

            <div
              key={index}
              className="bg-slate-700 p-3 rounded-xl"
            >

              {achievement}

            </div>

          ))

        )}

      </div>

    </div>

  )

}