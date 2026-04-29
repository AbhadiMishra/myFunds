import { Icon } from "./icons";

function FinanceIllustration() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-100 via-white to-green-100 shadow-soft dark:from-blue-950 dark:via-slate-900 dark:to-green-950" />
      <div className="absolute left-8 top-10 w-52 rounded-2xl border border-white bg-white p-5 shadow-xl shadow-blue-950/10 dark:border-slate-700 dark:bg-slate-900 sm:left-12 sm:w-64">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-sm font-bold text-slate-500 dark:text-slate-300">
            Loan Offer
          </span>
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
            Approved
          </span>
        </div>
        <div className="text-3xl font-black text-slate-950 dark:text-white">
          Rs. 8.5L
        </div>
        <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-2 w-4/5 rounded-full bg-accent" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 text-xs font-semibold text-slate-500 dark:text-slate-300">
          <span>10.75% ROI</span>
          <span>48 hrs</span>
        </div>
      </div>

      <div className="absolute bottom-10 right-6 w-56 rounded-2xl border border-white bg-white p-5 shadow-xl shadow-blue-950/10 dark:border-slate-700 dark:bg-slate-900 sm:right-10 sm:w-72">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-bold text-slate-500 dark:text-slate-300">
            Growth Score
          </span>
          <Icon name="speed" className="h-6 w-6 text-primary dark:text-blue-300" />
        </div>
        <div className="flex h-36 items-end gap-3">
          {["h-16", "h-24", "h-20", "h-32", "h-36"].map((heightClass) => (
            <div
              key={heightClass}
              className={`flex-1 rounded-t-xl bg-primary/90 dark:bg-blue-400 ${heightClass}`}
            />
          ))}
        </div>
      </div>

      <div className="absolute right-12 top-8 hidden rounded-2xl bg-primary p-4 text-white shadow-xl shadow-blue-900/20 sm:block">
        <Icon name="compare" className="h-8 w-8" />
      </div>
      <div className="absolute bottom-16 left-4 rounded-2xl bg-accent p-4 text-white shadow-xl shadow-green-900/20">
        <Icon name="check" className="h-8 w-8" />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden bg-white transition-colors dark:bg-slate-900">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="animate-slide-up">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-primary dark:bg-blue-950/70 dark:text-blue-300">
            Certified DSA financial marketplace
          </span>
          <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Your Financial Success Partner
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Compare loans, insurance, and credit card solutions from trusted
            banks and NBFCs with transparent guidance, faster approvals, and a
            fully digital process.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-blue-800 active:translate-y-0 active:scale-95"
            >
              Get Started
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-primary hover:text-primary active:translate-y-0 active:scale-95 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-blue-300 dark:hover:text-blue-300"
            >
              Check Eligibility
            </a>
          </div>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            {[
              ["50+", "Lenders"],
              ["24-72h", "Approval"],
              ["Rs. 0", "Hidden fees"],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-2xl font-black text-slate-950 dark:text-white">
                  {value}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fade-in lg:pl-6">
          <FinanceIllustration />
        </div>
      </div>
    </section>
  );
}
