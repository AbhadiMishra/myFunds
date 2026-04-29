import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Icon } from "./icons";

function CardModal({ title, items, renderCard, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 px-4 py-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${title}-modal-title`}
    >
      <motion.div
        className="flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 24 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-700">
          <h3 id={`${title}-modal-title`} className="text-xl font-black text-slate-950 dark:text-white">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Close modal"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-4 overflow-y-auto p-5">
          {items.map((item, index) => (
            <motion.div
              key={`${item.title || item.value || item.name}-${index}`}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              {renderCard(item, true)}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AutoSlidingBanner({ title, items, renderCard, speed = "animate-marquee" }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const loopedItems = [...items, ...items];

  return (
    <>
      <div className="banner-mask overflow-hidden">
        <div className={`banner-track flex w-max gap-5 ${speed}`}>
          {loopedItems.map((item, index) => (
            <button
              key={`${item.title || item.value || item.name}-${index}`}
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="w-[280px] shrink-0 text-left outline-none transition active:scale-[0.98] sm:w-[320px]"
            >
              {renderCard(item, false)}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <CardModal
            title={title}
            items={items}
            renderCard={renderCard}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
