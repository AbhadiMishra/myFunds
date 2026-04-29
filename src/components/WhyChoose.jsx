import { Icon } from "./icons";
import AutoSlidingBanner from "./AutoSlidingBanner";

const strengths = [
  {
    icon: "lenders",
    value: "50+ lenders",
    label: "Banks and NBFC partners for wider choice and better comparisons.",
  },
  {
    icon: "speed",
    value: "24-72 hour approval",
    label: "Streamlined digital processing for quicker decisions.",
  },
  {
    icon: "check",
    value: "Zero hidden charges",
    label: "Clear terms, visible fees, and honest recommendations.",
  },
  {
    icon: "support",
    value: "Personalized support",
    label: "Guidance from application to approval and beyond.",
  },
];

export default function WhyChoose() {
  const renderStrengthCard = (strength, isModalCard) => (
    <article
      className={`h-full rounded-xl border border-white/15 bg-white/10 p-6 shadow-lg shadow-blue-950/10 backdrop-blur transition hover:bg-white/15 dark:border-slate-700 dark:bg-slate-900 ${
        isModalCard ? "w-full border-slate-200 text-slate-950 dark:text-white" : "text-white"
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary dark:bg-blue-950 dark:text-blue-300">
        <Icon name={strength.icon} />
      </div>
      <h3 className="mt-5 text-xl font-black">{strength.value}</h3>
      <p className={`mt-2 leading-7 ${isModalCard ? "text-slate-600 dark:text-slate-300" : "text-blue-100"}`}>
        {strength.label}
      </p>
    </article>
  );

  return (
    <section className="bg-primary py-16 text-white transition-colors dark:bg-slate-950 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:items-center">
          <div>
            <span className="text-sm font-black uppercase tracking-widest text-green-300">
              DSA strengths
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Built for confidence from first check to final approval
            </h2>
            <p className="mt-5 text-lg leading-8 text-blue-100">
              myFunds combines partner access, transparent comparisons, and
              human support so customers can make informed decisions faster.
            </p>
          </div>

          <div className="min-w-0">
            <AutoSlidingBanner
              title="Why choose myFunds"
              items={strengths}
              renderCard={renderStrengthCard}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
