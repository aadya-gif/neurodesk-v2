import { motion } from "framer-motion"

export default function StatsCard(props) {

  return (

    <motion.div

      initial={{ opacity: 0, y: 30 }}

      animate={{ opacity: 1, y: 0 }}

      whileHover={{
        scale: 1.03
      }}

      transition={{
        duration: 0.4
      }}

      className="
bg-black/40
backdrop-blur-xl
border border-cyan-400/10
p-6
rounded-2xl
shadow-cyan-500/10
shadow-2xl
cursor-pointer
"
    >

      <h3 className="text-xl font-semibold mb-4 text-white">

        {props.title}

      </h3>

      <p className="text-5xl font-bold text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.8)]">

        {props.value}

      </p>

    </motion.div>

  )

}