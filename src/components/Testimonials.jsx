import AutoSlidingBanner from "./AutoSlidingBanner";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Business Owner",
    quote:
      "myFunds helped me secure a business loan within 48 hours when my traditional bank took weeks. The process was transparent and quick.",
  },
  {
    name: "Priya Sharma",
    role: "Marketing Consultant",
    quote:
      "The team compared multiple offers and explained every fee clearly. I knew exactly what I was choosing before applying.",
  },
  {
    name: "Amit Verma",
    role: "Salaried Professional",
    quote:
      "I got credit card and insurance guidance in one place. The callback support made the whole experience effortless.",
  },
];

export default function Testimonials() {
  const renderTestimonialCard = (testimonial, isModalCard) => (
    <article
      className={`h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 ${
        isModalCard ? "w-full" : ""
      }`}
    >
      <div className="text-5xl font-black leading-none text-primary/20">"</div>
      <p className="mt-1 leading-7 text-slate-700 dark:text-slate-300">
        {testimonial.quote}
      </p>
      <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
        <h3 className="font-black text-slate-950 dark:text-white">{testimonial.name}</h3>
        <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
          {testimonial.role}
        </p>
      </div>
    </article>
  );

  return (
    <section className="bg-slate-50 py-16 transition-colors dark:bg-slate-950 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-black uppercase tracking-widest text-accent">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Trusted by customers across financial needs
          </h2>
        </div>

        <div className="mt-12">
          <AutoSlidingBanner
            title="Customer testimonials"
            items={testimonials}
            renderCard={renderTestimonialCard}
            speed="animate-[marquee_18s_linear_infinite]"
          />
        </div>
      </div>
    </section>
  );
}
