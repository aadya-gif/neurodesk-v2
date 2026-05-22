export default function GoalCard() {

  return (

    <div
      className="
      bg-black/40
      backdrop-blur-xl
      border border-emerald-400/10
      rounded-2xl
      p-6
      shadow-[0_0_30px_rgba(16,185,129,0.08)]
      "
    >

      <h2 className="text-2xl font-bold text-emerald-400 mb-5">

        🎯 Today's Goal

      </h2>

      <div className="space-y-4">

        <div>

          <p className="mb-2">
            Study Progress
          </p>

          <div className="w-full h-3 bg-black/30 rounded-full">

            <div className="
            h-3
            w-[70%]
            bg-emerald-400
            rounded-full
            " />

          </div>

        </div>

        <p className="text-gray-300">

          ✅ Finish AI Assignment

        </p>

        <p className="text-gray-300">

          ✅ Revise Signals Module

        </p>

        <p className="text-gray-300">

          ⏳ Complete 5 Study Hours

        </p>

      </div>

    </div>

  )

}