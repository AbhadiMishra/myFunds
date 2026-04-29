import { Icon } from "./icons";
import AutoSlidingBanner from "./AutoSlidingBanner";

const services = [
  {
    icon: "loan",
    title: "Personal Loan",
    description: "Flexible personal financing for planned expenses, emergencies, and upgrades.",
    points: ["Quick eligibility check", "Competitive rates", "Minimal documents"],
  },
  {
    icon: "marketplace",
    title: "Business Loan",
    description: "Working capital and expansion funding for growing businesses and founders.",
    points: ["Tailored offers", "Fast processing", "Lender comparison"],
  },
  {
    icon: "card",
    title: "Credit Cards",
    description: "Find cards aligned to travel, rewards, cashback, and everyday spending.",
    points: ["Zero-fee options", "Reward matching", "Application support"],
  },
  {
    icon: "shield",
    title: "Insurance",
    description: "Life, health, motor, and commercial insurance with practical claim support.",
    points: ["Wide coverage", "Premium comparison", "Claim guidance"],
  },
];

export default function Services() {
  const renderServiceCard = (service, isModalCard) => (
    <article
      className={`group h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 ${
        isModalCard ? "w-full" : ""
      }`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-primary transition group-hover:bg-primary group-hover:text-white dark:bg-slate-800 dark:text-blue-300">
        <Icon name={service.icon} className="h-7 w-7" />
      </div>
      <h3 className="mt-6 text-xl font-black text-slate-950 dark:text-white">
        {service.title}
      </h3>
      <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
        {service.description}
      </p>
      <ul className="mt-5 space-y-3">
        {service.points.map((point) => (
          <li
            key={point}
            className="flex items-center gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300"
          >
            <Icon name="check" className="h-4 w-4 text-accent" />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );

  return (
    <section id="services" className="bg-white py-16 transition-colors dark:bg-slate-900 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-black uppercase tracking-widest text-accent">
            Services
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Products for every financial milestone
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Choose from practical financial solutions built around speed,
            transparency, and personal guidance.
          </p>
        </div>

        <div className="mt-12">
          <AutoSlidingBanner
            title="myFunds services"
            items={services}
            renderCard={renderServiceCard}
          />
        </div>
      </div>
    </section>
  );
}
