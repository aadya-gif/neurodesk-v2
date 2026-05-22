import Analytics from "../components/Analytics"
import { motion } from "framer-motion"
export default function AnalyticsPage() {

  return (

    <motion.div>

      <h1 className="text-4xl font-bold mb-10">
        📊 Analytics
      </h1>

      <Analytics />

    </motion.div>

  )

}