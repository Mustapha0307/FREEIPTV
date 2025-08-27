// "use client"
// import { motion } from "framer-motion"

// export default function LoadingScreen() {
//   return (
//     <div className="flex flex-col gap-2 items-center justify-center h-[90dvh] bg-black/30 backdrop-blur-sm">
//       <motion.div
//         className="w-16 h-16 border-4 border-transparent border-t-orange-500 border-r-orange-500  rounded-full"
//         animate={{ rotate: 360, borderBottom: ["1px solid #ffffff", "1px solid #ff6600", "1px solid #ffffff"] }}
//         transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
//       />
//       <motion.span
//         className="ml-4 text-white text-xl font-semibold tracking-wide"
//         animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
//         transition={{ repeat: Infinity, duration: 2 }}
//       >
//         Loading...
//       </motion.span>
//     </div>
//   )
// }


"use client"
import { motion } from "framer-motion"
import { MonitorPlay } from "lucide-react"

export default function TVLoading() {
  return (
    <div className="flex flex-col absolute w-[calc(100dvw-0px)] top-0 items-center justify-center h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex items-center space-x-3"
      >
        <MonitorPlay className="w-12 h-12 text-orange-500 animate-pulse" />
        <h1 className="text-2xl md:text-3xl font-bold animate-pulse tracking-wide">
          Loading FamilyTV
        </h1>
      </motion.div>

      <motion.div
        className="mt-6 w-48 h-2 bg-gray-700 rounded-full overflow-hidden"
        initial={{ width: 0 }}
        animate={{ width: "12rem" }}
        transition={{ duration: 2 }}
      >
        <motion.div
          className="h-full bg-orange-500"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 2,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <p className="mt-4 text-sm text-gray-400 tracking-wider">
        Please wait while we tune your channels...
      </p>
    </div>
  )
}
