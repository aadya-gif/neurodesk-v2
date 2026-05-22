import { useState, useEffect } from "react"
export default function AISection() {

  const [messages, setMessages] = useState(() => {

  const savedMessages =
    localStorage.getItem("aiMessages")

  return savedMessages
    ? JSON.parse(savedMessages)
    : []

})

  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  

  async function sendMessage() {

    if (input.trim() === "") return

    const userMessage = {
      text: input,
      sender: "user"
    }

    // UPDATED CHAT HISTORY
    const updatedMessages = [
      ...messages,
      userMessage
    ]

    // SHOW USER MESSAGE IN UI
    setMessages(updatedMessages)

    const currentInput = input

    setInput("")

    setLoading(true)

    try {

      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",

          headers: {
            "Authorization":
              `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,

            "Content-Type": "application/json",
          },

          body: JSON.stringify({

            model: "openai/gpt-3.5-turbo",

            messages: [

              {
                role: "system",
                content:
                  "You are a helpful AI study assistant. Remember previous conversation messages and answer contextually."
              },

              ...updatedMessages.map((msg) => ({
                role:
                  msg.sender === "user"
                    ? "user"
                    : "assistant",

                content: msg.text
              }))

            ]

          })

        }
      )

      const data = await response.json()

      console.log(data)

      if (!data.choices) {

        throw new Error(JSON.stringify(data))

      }

      const aiText =
        data.choices[0].message.content

      const aiMessage = {
        text: aiText,
        sender: "ai"
      }

      // ADD AI RESPONSE TO CHAT
      setMessages((prev) => [
        ...prev,
        aiMessage
      ])

    } catch (error) {

      console.log(error)

      const aiMessage = {
        text: error.toString(),
        sender: "ai"
      }

      setMessages((prev) => [
        ...prev,
        aiMessage
      ])

    }

    setLoading(false)
  }

  return (

    <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-5">
        🤖 AI Study Assistant
      </h2>

      {/* CHAT AREA */}
      <div className="bg-slate-700 h-96 rounded-xl p-4 overflow-y-auto mb-5 space-y-4">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`p-3 rounded-xl max-w-[80%] ${
              msg.sender === "user"
                ? "bg-emerald-500 hover:bg-emerald-400 transition-all duration-300 ml-auto"
                : "bg-slate-600"
            }`}
          >

            {msg.text}

          </div>

        ))}

        {loading && (

          <p className="text-gray-300">
            AI is thinking...
          </p>

        )}

      </div>

      {/* INPUT AREA */}
      <div className="flex gap-3">

        <input
          type="text"
          placeholder="Ask AI anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-3 rounded-xl bg-slate-700 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-emerald-500 hover:bg-emerald-400 transition-all duration-300 px-5 rounded-xl hover:scale-105 transition duration-200"
        >
          Send
        </button>

      </div>

    </div>

  )

}