import { useState, useEffect } from "react"

export default function Pomodoro() {

  // 25 MINUTES
  const [time, setTime] = useState(1500)

  // TIMER STATE
  const [isRunning, setIsRunning] = useState(false)
  const [minutesInput, setMinutesInput] = useState(25)


  // TIMER LOGIC
  useEffect(() => {

    let interval

    if(isRunning){

      interval = setInterval(() => {

        setTime((prevTime) => prevTime - 1)

      }, 1000)

    }

    return () => clearInterval(interval)

  }, [isRunning])


  // FORMAT TIME
  function formatTime(){

    const minutes = Math.floor(time / 60)

    const seconds = time % 60

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }


  // RESET
  function resetTimer(){

    setTime(1500)

    setIsRunning(false)
  }


  return (

    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-5">
        ⏳ Pomodoro Timer
      </h2>
<input
  type="number"
  value={minutesInput}
  onChange={(e) => setMinutesInput(e.target.value)}
  className="bg-slate-700 p-3 rounded-xl mb-5 w-32 text-center"
  placeholder="Minutes"
/>
      <h1 className="text-6xl font-bold text-cyan-400 mb-8">
        {formatTime()}
      </h1>

      <div className="flex gap-4">

        <button
         onClick={() => {

  setTime(minutesInput * 60)

  setIsRunning(true)

}}
         className="bg-green-500 px-5 py-2 rounded-xl hover:scale-105 transition duration-200"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
        className="bg-yellow-500 px-5 py-2 rounded-xl hover:scale-105 transition duration-200"
        >
          Pause
        </button>

        <button
          onClick={resetTimer}
         className="bg-red-500 px-5 py-2 rounded-xl hover:scale-105 transition duration-200"
        >
          Reset
        </button>

      </div>

    </div>

  )

}