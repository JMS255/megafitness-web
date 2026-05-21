const plans = [
  {
    name: "Day Pass",
    price: "₱400",
    period: "per day",
    popular: false,
    features: [
      "Full gym access",
      "All equipment included",
      "Locker access",
      "No commitment",
    ],
    cta: "Get a Day Pass",
  },
  {
    name: "Student",
    price: "₱2,000",
    period: "per month",
    popular: true,
    features: [
      "Full gym access",
      "GX classes included",
      "Student ID required",
      "Locker access",
      "Priority scheduling",
    ],
    cta: "Join as Student",
  },
  {
    name: "Regular",
    price: "₱2,500",
    period: "per month",
    popular: false,
    features: [
      "Full gym access",
      "GX classes included",
      "Locker access",
      "Priority scheduling",
      "Progress tracking",
    ],
    cta: "Join as Regular",
  },
];

export default function Pricing() {
  return (
    <section id="membership" className="bg-navy py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
            Membership
          </p>
          <h2 className="text-4xl font-black text-white">Choose Your Plan</h2>
          <p className="text-white/50 mt-3">
            Flexible options for every lifestyle and budget.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-7 border flex flex-col ${
                plan.popular
                  ? "bg-gold border-gold shadow-[0_0_40px_rgba(245,176,0,0.2)]"
                  : "bg-navy-800 border-white/10 hover:border-gold/30 transition-colors"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-navy text-gold text-xs font-black tracking-widest uppercase px-4 py-1 rounded-full border border-gold">
                  Most Popular
                </div>
              )}

              <div className={plan.popular ? "text-navy" : "text-white"}>
                <p className="text-sm font-bold tracking-wider uppercase mb-1 opacity-70">
                  {plan.name}
                </p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-black">{plan.price}</span>
                </div>
                <p className="text-xs opacity-60 mb-6">{plan.period}</p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span className={plan.popular ? "text-navy" : "text-gold"}>
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`block text-center font-bold py-3 rounded-lg transition-colors text-sm ${
                  plan.popular
                    ? "bg-navy text-gold hover:bg-navy-700"
                    : "bg-gold/10 border border-gold/30 text-gold hover:bg-gold hover:text-navy"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-white/30 text-xs mt-6">
          Prices may vary. Visit us or message us on Facebook for the latest
          rates.
        </p>
      </div>
    </section>
  );
}
