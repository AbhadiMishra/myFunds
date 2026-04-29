const footerLinks = {
  Products: ["Personal Loan", "Credit Cards", "Business Loan", "Home Loan"],
  Services: ["Credit Score Check", "EMI Calculator", "Loan Eligibility", "Balance Transfer"],
  Company: ["About Us", "Contact", "Careers", "Blog"],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_2fr]">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3 transition active:scale-[0.98]"
              aria-label="myFunds home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-primary">
                MF
              </span>
              <span className="text-2xl font-extrabold tracking-tight">
                my<span className="text-accent">Funds</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm leading-7 text-slate-300">
              Your trusted partner for transparent, efficient financial
              solutions with access to multiple lenders.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-white/10 px-3 py-2">Urban Money</span>
              <span className="rounded-full bg-white/10 px-3 py-2">First Adviser Finance</span>
              <span className="rounded-full bg-white/10 px-3 py-2">Finance Budha</span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="font-black">{heading}</h3>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#contact"
                        className="text-sm text-slate-300 transition hover:text-white active:text-accent"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 myFunds. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Disclaimer"].map((link) => (
              <a key={link} href="#home" className="transition hover:text-white active:text-accent">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
