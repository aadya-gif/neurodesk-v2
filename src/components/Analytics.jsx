import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts"

export default function Analytics() {

  const data = [

    {
      day: "Mon",
      hours: 2
    },

    {
      day: "Tue",
      hours: 4
    },

    {
      day: "Wed",
      hours: 3
    },

    {
      day: "Thu",
      hours: 5
    },

    {
      day: "Fri",
      hours: 6
    },

    {
      day: "Sat",
      hours: 4
    },

    {
      day: "Sun",
      hours: 7
    }

  ]

  return (

    <div
      className="
      bg-black/40
      backdrop-blur-xl
      border border-cyan-400/10
      rounded-2xl
      p-6
      shadow-[0_0_30px_rgba(34,211,238,0.08)]
      "
    >

      <h2 className="text-3xl font-bold mb-8 text-cyan-300">

        📈 Study Analytics

      </h2>


      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div
          className="
          bg-black/30
          border border-emerald-400/10
          rounded-2xl
          p-5
          shadow-lg
          "
        >

          <h3 className="text-gray-400 mb-2">
            Total Study Hours
          </h3>

          <p className="text-4xl font-bold text-emerald-400">

            31h

          </p>

        </div>


        <div
          className="
          bg-black/30
          border border-cyan-400/10
          rounded-2xl
          p-5
          shadow-lg
          "
        >

          <h3 className="text-gray-400 mb-2">
            Current Streak
          </h3>

          <p className="text-4xl font-bold text-cyan-300">

            12

          </p>

        </div>


        <div
          className="
          bg-black/30
          border border-purple-400/10
          rounded-2xl
          p-5
          shadow-lg
          "
        >

          <h3 className="text-gray-400 mb-2">
            Productivity Score
          </h3>

          <p className="text-4xl font-bold text-purple-300">

            89%

          </p>

        </div>

      </div>


      {/* CHART */}
      <div className="h-[350px] w-full">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1f2937"
            />

            <XAxis
              dataKey="day"
              stroke="#9ca3af"
            />

            <YAxis
              stroke="#9ca3af"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="hours"
              stroke="#34d399"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  )

}