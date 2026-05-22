import { useState } from "react"
import * as pdfjsLib from "pdfjs-dist"
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url"

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

export default function PDFUploader() {

  const [pdfText, setPdfText] = useState("")

  const [summary, setSummary] = useState("")
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [flashcards, setFlashcards] = useState("")
const [quiz, setQuiz] = useState("")
const [quizLoading, setQuizLoading] = useState(false)
  const [summaryLoading, setSummaryLoading] = useState(false)
  const [questionLoading, setQuestionLoading] = useState(false)
  const [flashcardLoading, setFlashcardLoading] = useState(false)



  // PDF UPLOAD + TEXT EXTRACTION
  async function handleFileUpload(event) {

    const file = event.target.files[0]

    if (!file) return

    const reader = new FileReader()

    reader.onload = async function () {

      const typedArray =
        new Uint8Array(this.result)

      const pdf =
        await pdfjsLib.getDocument({
          data: typedArray
        }).promise

      let extractedText = ""

      for (let i = 1; i <= pdf.numPages; i++) {

        const page = await pdf.getPage(i)

        const content =
          await page.getTextContent()

        const strings =
          content.items.map(
            (item) => item.str
          )

        extractedText +=
          strings.join(" ") + "\n"

      }

      setPdfText(extractedText)

    }

    reader.readAsArrayBuffer(file)

  }



  // AI SUMMARY
  async function summarizePDF() {

    if (!pdfText) return

    setSummaryLoading(true)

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
                  "You are a helpful AI study tutor."
              },

              {
                role: "user",
                content:
                  `Summarize these study notes:\n\n${pdfText.slice(0, 4000)}`
              }

            ]

          })

        }
      )

      const data = await response.json()

      const aiSummary =
        data.choices[0].message.content

      setSummary(aiSummary)

    } catch(error){

      console.log(error)

      setSummary(
        "AI failed to summarize 😭"
      )

    }

    setSummaryLoading(false)
  }



  // ASK QUESTIONS ABOUT PDF
  async function askPDFQuestion() {

    if (!pdfText || !question) return

    setQuestionLoading(true)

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
                  "You are a helpful AI study tutor."
              },

              {
                role: "user",
                content:
                  `Here are study notes:\n\n${pdfText.slice(0, 4000)}`
              },

              {
                role: "user",
                content:
                  `Answer this question from the notes:\n${question}`
              }

            ]

          })

        }
      )

      const data = await response.json()

      const aiAnswer =
        data.choices[0].message.content

      setAnswer(aiAnswer)

    } catch(error){

      console.log(error)

      setAnswer("AI failed 😭")

    }

    setQuestionLoading(false)
  }



  // GENERATE FLASHCARDS
  async function generateFlashcards() {

    if (!pdfText) return

    setFlashcardLoading(true)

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
                  "You are an AI study assistant."
              },

              {
                role: "user",
                content:
                  `Generate study flashcards from these notes:\n\n${pdfText.slice(0, 4000)}`
              }

            ]

          })

        }
      )

      const data = await response.json()

      const aiFlashcards =
        data.choices[0].message.content

      setFlashcards(aiFlashcards)

    } catch(error){

      console.log(error)

      setFlashcards(
        "Failed to generate flashcards 😭"
      )

    }

    setFlashcardLoading(false)
  }

async function generateQuiz() {

  if (!pdfText) return

  setQuizLoading(true)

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
                "You are an AI quiz generator."
            },

            {
              role: "user",
              content:
                `Generate 5 MCQ quiz questions from these notes:\n\n${pdfText.slice(0, 4000)}`
            }

          ]

        })

      }
    )

    const data = await response.json()

    const aiQuiz =
      data.choices[0].message.content

    setQuiz(aiQuiz)

  } catch(error){

    console.log(error)

    setQuiz("Failed to generate quiz 😭")

  }

  setQuizLoading(false)
}

  return (

    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-5">
        📄 PDF AI Tutor
      </h2>


      {/* FILE INPUT */}
      <input
        type="file"
        accept=".pdf"
        onChange={handleFileUpload}
        className="mb-5"
      />


      {/* PDF STATUS */}
      <div className="bg-slate-700 p-4 rounded-xl mb-5">

        {pdfText
          ? "✅ PDF uploaded successfully"
          : "Upload a PDF..."}

      </div>


      {/* SUMMARY BUTTON */}
      <button
        onClick={summarizePDF}
        className="bg-cyan-500 px-5 py-2 rounded-xl mb-5"
      >

        ✨ Summarize PDF

      </button>


      {/* SUMMARY OUTPUT */}
      <div className="bg-slate-700 p-4 rounded-xl min-h-[120px] whitespace-pre-wrap">

        {summaryLoading
          ? "AI is summarizing..."
          : summary || "AI summary will appear here..."}

      </div>


      {/* QUESTION INPUT */}
      <input
        type="text"
        placeholder="Ask about the PDF..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="w-full p-3 rounded-xl bg-slate-700 outline-none mt-5"
      />


      {/* ASK BUTTON */}
      <button
        onClick={askPDFQuestion}
        className="bg-cyan-500 px-5 py-2 rounded-xl mt-4"
      >

        ❓ Ask AI

      </button>


      {/* ANSWER OUTPUT */}
      <div className="bg-slate-700 p-4 rounded-xl mt-5 min-h-[120px] whitespace-pre-wrap">

        {questionLoading
          ? "AI is thinking..."
          : answer || "AI answers will appear here..."}

      </div>


      {/* FLASHCARD BUTTON */}
      <button
        onClick={generateFlashcards}
        className="bg-cyan-500 px-5 py-2 rounded-xl mt-5"
      >

        🧠 Generate Flashcards

      </button>


      {/* FLASHCARD OUTPUT */}
      <div className="bg-slate-700 p-4 rounded-xl mt-5 min-h-[150px] whitespace-pre-wrap">

        {flashcardLoading
          ? "Generating flashcards..."
          : flashcards || "Flashcards will appear here..."}

      </div>
      <button
  onClick={generateQuiz}
  className="bg-cyan-500 px-5 py-2 rounded-xl mt-5"
>

  🧪 Generate Quiz

</button>
<div className="bg-slate-700 p-4 rounded-xl mt-5 min-h-[150px] whitespace-pre-wrap">

  {quizLoading
    ? "Generating quiz..."
    : quiz || "Quiz will appear here..."}

</div>

    </div>

  )

}