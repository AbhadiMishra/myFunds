import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-slate-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          className="absolute h-28 w-28 rounded-full border border-blue-200 dark:border-blue-500/30"
          animate={{ scale: [1, 1.35, 1], opacity: [0.7, 0.15, 0.7] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-2xl font-black text-white shadow-2xl shadow-blue-900/30"
          animate={{ rotate: [0, 8, -8, 0], y: [0, -8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          MF
        </motion.div>
        <motion.div
          className="mt-6 text-3xl font-black tracking-tight text-primary dark:text-blue-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          my<span className="text-accent">Funds</span>
        </motion.div>
        <motion.div className="mt-5 flex gap-2">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="h-2.5 w-2.5 rounded-full bg-accent"
              animate={{ y: [0, -8, 0], opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 0.85, repeat: Infinity, delay: dot * 0.12 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
