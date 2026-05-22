import { useState, useEffect } from "react"
import { supabase }
from "../lib/supabase"

export default function TaskSection({
  setXp,
  user
}) {

  // LOAD SAVED TASKS SAFELY
 const [tasks, setTasks] = useState(() => {

  const savedTasks = localStorage.getItem("tasks")

  return savedTasks ? JSON.parse(savedTasks) : []

})
useEffect(() => {

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  )

}, [tasks])

  // INPUT VALUE
  const [input, setInput] = useState("")


  // SAVE TASKS
  useEffect(() => {

    localStorage.setItem("tasks", JSON.stringify(tasks))

  }, [tasks])


  // ADD TASK
  function addTask() {

   if(input.trim() === "") return

  setTasks([
  ...tasks,
  {
    text: input,
    completed: false
  }
])
  setXp((prevXp) => prevXp + 10)

  setInput("")
  }

function toggleTask(index){

  const updatedTasks = [...tasks]

  // TOGGLE COMPLETE
  updatedTasks[index].completed =
    !updatedTasks[index].completed


  // GIVE BONUS XP ONLY WHEN COMPLETING
  if(updatedTasks[index].completed){

    setXp((prevXp) => prevXp + 50)

  }

  setTasks(updatedTasks)
}
  // DELETE TASK
  function deleteTask(index) {

    const updatedTasks = tasks.filter((task, i) => i !== index)

    setTasks(updatedTasks)
  }

  useEffect(() => {

  if (!user) return

  async function loadTasks() {

    const { data } =
      await supabase
        .from("profiles")
        .select("tasks")
        .eq("id", user.id)
        .single()

    if (data?.tasks) {

      setTasks(data.tasks)

    }

  }

  loadTasks()

}, [user])

useEffect(() => {

  if (!user) return

  async function saveTasks() {

    await supabase
      .from("profiles")
      .update({
        tasks
      })
      .eq("id", user.id)

  }

  saveTasks()

}, [tasks])

  return (

    <div className="bg-bg-black/30 backdrop-blur-lg border border-emerald-500/10 p-6 rounded-2xl shadow-lg h-fit">

      <h2 className="text-2xl font-bold mb-5">
        📝 Tasks
      </h2>


      {/* INPUT */}
      <div className="flex gap-3 mb-5">

        <input
          type="text"
          placeholder="Add a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-3 rounded-xl bg-slate-700 outline-none"
        />

        <button
          onClick={addTask}
          className="bg-emerald-500 hover:bg-emerald-400 transition-all duration-300 px-5 rounded-xl hover:scale-105 transition duration-200"
        >
          Add
        </button>

      </div>


      {/* TASK LIST */}
      <div className="space-y-3">

        {tasks.map((task, index) => (

          <div
            key={index}
            className="bg-black/40 backdrop-blur-xl border border-cyan-400/10 p-3 rounded-xl flex justify-between items-center"
          >

           <p
  className={task.completed ? "line-through text-gray-400" : ""}
>
  {task.text}
</p>
<button
  onClick={() => toggleTask(index)}
  className="text-green-400 hover:text-green-300"
>
  ✓
</button>
            <button
              onClick={() => deleteTask(index)}
              className="text-red-400 hover:text-red-300"
            >
              ✕
            </button>

          </div>

        ))}

      </div>

    </div>

  )

}