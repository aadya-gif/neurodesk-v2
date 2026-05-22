import { useState } from "react"

import { motion } from "framer-motion"

import { supabase }
from "../lib/supabase"

export default function Auth() {

  const [email, setEmail] =
    useState("")

  const [password, setPassword] =
    useState("")

  const [loading, setLoading] =
    useState(false)

  async function signUp() {

    setLoading(true)

  const {
  data,
  error
} =
      await supabase.auth.signUp({

        email,
        password

      })

    if (error) {

      alert(error.message)

    }

    else {

  const user =
    data.user

  await supabase
    .from("profiles")
    .insert([

      {
        id: user.id,
        email: user.email,
        xp: 1250,
        tasks: []
      }

    ])

  alert(
    "Account created successfully 😭🔥"
  )

}

    setLoading(false)

  }


  async function signIn() {

    setLoading(true)

    const { error } =
      await supabase.auth.signInWithPassword({

        email,
        password

      })

    if (error) {

      alert(error.message)

    }

    else {

      alert(
        "Welcome back 😭🔥"
      )

    }

    setLoading(false)

  }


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

      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-[radial-gradient(circle_at_top,#064e3b,#000000_60%)]
      text-white
      p-6
      "
    >

      <div
        className="
        w-full
        max-w-md
        bg-black/40
        backdrop-blur-xl
        border border-emerald-400/10
        rounded-3xl
        p-8
        shadow-[0_0_30px_rgba(16,185,129,0.1)]
        "
      >

        <h1
          className="
          text-4xl
          font-bold
          text-center
          text-emerald-400
          mb-8
          "
        >

          ✦ NeuroDesk

        </h1>


        <div className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }

            className="
            w-full
            p-4
            rounded-xl
            bg-black/30
            border border-emerald-400/10
            outline-none
            "
          />


          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }

            className="
            w-full
            p-4
            rounded-xl
            bg-black/30
            border border-emerald-400/10
            outline-none
            "
          />


          <button

            onClick={signIn}

            disabled={loading}

            className="
            w-full
            bg-emerald-500
            hover:bg-emerald-400
            text-black
            font-bold
            py-4
            rounded-xl
            transition-all
            duration-300
            "

          >

            Login

          </button>


          <button

            onClick={signUp}

            disabled={loading}

            className="
            w-full
            border
            border-emerald-400/20
            hover:bg-emerald-500/10
            py-4
            rounded-xl
            transition-all
            duration-300
            "

          >

            Create Account

          </button>

        </div>

      </div>

    </motion.div>

  )

}