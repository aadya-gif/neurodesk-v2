import { motion } from "framer-motion"

import PDFUploader from "../components/PDFUploader"

export default function Tutor() {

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

      className="space-y-8"
    >

      {/* HEADER */}
      <div>

        <h1
          className="
          text-5xl
          font-bold
          text-emerald-400
          drop-shadow-[0_0_20px_rgba(16,185,129,0.6)]
          "
        >

          📄 AI Tutor

        </h1>

        <p className="text-gray-400 mt-3 text-lg">

          Upload notes, PDFs, or study material
          and let Nova help you learn smarter.

        </p>

      </div>


      {/* QUICK ACTIONS */}
      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-6
        "
      >

        <div
          className="
          bg-black/30
          backdrop-blur-xl
          border border-emerald-400/10
          rounded-2xl
          p-6
          shadow-[0_0_25px_rgba(16,185,129,0.08)]
          hover:-translate-y-1
          transition-all
          duration-300
          "
        >

          <h2 className="text-2xl font-bold text-emerald-400 mb-3">

            📝 Summaries

          </h2>

          <p className="text-gray-300">

            Generate concise AI-powered
            summaries instantly.

          </p>

        </div>


        <div
          className="
          bg-black/30
          backdrop-blur-xl
          border border-cyan-400/10
          rounded-2xl
          p-6
          shadow-[0_0_25px_rgba(34,211,238,0.08)]
          hover:-translate-y-1
          transition-all
          duration-300
          "
        >

          <h2 className="text-2xl font-bold text-cyan-300 mb-3">

            🧠 Flashcards

          </h2>

          <p className="text-gray-300">

            Turn notes into interactive
            flashcards automatically.

          </p>

        </div>


        <div
          className="
          bg-black/30
          backdrop-blur-xl
          border border-purple-400/10
          rounded-2xl
          p-6
          shadow-[0_0_25px_rgba(168,85,247,0.08)]
          hover:-translate-y-1
          transition-all
          duration-300
          "
        >

          <h2 className="text-2xl font-bold text-purple-300 mb-3">

            ❓ Quizzes

          </h2>

          <p className="text-gray-300">

            Generate MCQs and practice
            tests from your PDFs.

          </p>

        </div>

      </div>


      {/* PDF UPLOADER */}
      <PDFUploader />

    </motion.div>

  )

}