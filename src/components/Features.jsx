import { Icon } from "./icons";
import AutoSlidingBanner from "./AutoSlidingBanner";

const features = [
  {
    icon: "lenders",
    title: "Multi-lender access",
    description: "Compare options from banks and NBFCs to find a better fit for your needs.",
  },
  {
    icon: "compare",
    title: "Transparent comparison",
    description: "See rates, fees, eligibility, and repayment terms clearly before you apply.",
  },
  {
    icon: "speed",
    title: "Faster approval",
    description: "Digital-first workflows help reduce turnaround time from days to hours.",
  },
  {
    icon: "document",
    title: "Reduced paperwork",
    description: "Simplified document collection keeps your application moving smoothly.",
  },
  {
    icon: "marketplace",
    title: "One-stop marketplace",
    description: "Loans, cards, insurance, and balance transfer support in one trusted place.",
  },
];

export default function Features() {
  const renderFeatureCard = (feature, isModalCard) => (
    <article
      className={`h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 ${
        isModalCard ? "w-full" : ""
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary dark:bg-blue-950/60 dark:text-blue-300">
        <Icon name={feature.icon} />
      </div>
      <h3 className="mt-5 text-xl font-black text-slate-950 dark:text-white">
        {feature.title}
      </h3>
      <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
        {feature.description}
      </p>
    </article>
  );

  return (
    <section id="features" className="bg-slate-50 py-16 transition-colors dark:bg-slate-950 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-black uppercase tracking-widest text-accent">
            Why myFunds
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Financial decisions made clearer
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
            A cleaner way to discover, compare, and apply for financial products
            without hidden complexity.
          </p>
        </div>

        <div className="mt-12">
          <AutoSlidingBanner
            title="myFunds features"
            items={features}
            renderCard={renderFeatureCard}
          />
        </div>
      </div>
    </section>
  );
}
