const services = ["Personal Loan", "Business Loan", "Credit Cards", "Insurance"];

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-16 transition-colors dark:bg-slate-900 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <span className="text-sm font-black uppercase tracking-widest text-accent">
            Get in touch
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Ready to compare your best options?
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Share a few details and the myFunds team will help you explore the
            right financial product for your goal.
          </p>

          <div className="mt-8 space-y-4">
            {[
              ["Email", "hello@myfunds.in"],
              ["Phone", "+91 63875 57389"],
              ["Location", "Lucknow, Uttar Pradesh"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-sm font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  {label}
                </p>
                <p className="mt-1 font-bold text-slate-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <form className="rounded-xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-950 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Name</span>
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900 dark:focus:ring-blue-950"
              />
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Email</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900 dark:focus:ring-blue-950"
              />
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Phone</span>
              <input
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900 dark:focus:ring-blue-950"
              />
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Service</span>
              <select
                name="service"
                defaultValue=""
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900 dark:focus:ring-blue-950"
              >
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-5 block">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Message</span>
            <textarea
              name="message"
              rows="5"
              placeholder="Tell us what you are looking for"
              className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:bg-slate-900 dark:focus:ring-blue-950"
            />
          </label>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-primary px-6 py-4 text-sm font-black text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-blue-800 active:translate-y-0 active:scale-[0.99]"
          >
            Request Callback
          </button>
        </form>
      </div>
    </section>
  );
}
