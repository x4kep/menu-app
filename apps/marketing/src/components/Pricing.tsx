const steps = [
  {
    number: "01",
    title: "Open app",
    detail: "QR code ready",
    icon: "Q",
  },
  {
    number: "02",
    title: "Scan at counter",
    detail: "2 seconds",
    icon: "S",
  },
  {
    number: "03",
    title: "Points land instantly",
    detail: "Notification",
    icon: "P",
  },
  {
    number: "04",
    title: "Streak tracked",
    detail: "Rewards unlock",
    icon: "R",
  },
];

const plans = [
  {
    name: "Starter",
    price: "\u20AC19",
    period: "/mo",
    description: "For single-location cafes getting started with loyalty",
    features: [
      "1 Location",
      "Loyalty Points",
      "Digital Stamp Card",
      "Basic Analytics",
      "Email Support",
    ],
  },
  {
    name: "Daily",
    price: "\u20AC29",
    period: "/mo",
    description: "For cafes ready to maximize daily engagement",
    features: [
      "Up to 3 Locations",
      "Everything in Starter",
      "Daily Streaks",
      "Spin Wheel",
      "Smart Notifications",
      "Priority Support",
    ],
    popular: true,
  },
  {
    name: "VIP",
    price: "\u20AC49",
    period: "/mo",
    description: "For ambitious cafes and small chains",
    features: [
      "Unlimited Locations",
      "Everything in Daily",
      "Pre-Order & Skip Line",
      "Advanced Analytics",
      "Custom Branding",
      "Dedicated Account Manager",
    ],
  },
];

export function Pricing() {
  return (
    <>
      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 bg-[var(--color-espresso)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-wide uppercase text-[var(--color-caramel)] mb-3">
              Seamless experience
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--color-cream)] mb-5">
              How It Works
            </h2>
            <p className="text-lg text-[var(--color-mocha)] max-w-xl mx-auto">
              From door to reward in under 10 seconds. No friction, no fuss.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <span className="text-5xl font-black text-[var(--color-caramel)]/20 absolute top-4 right-5 select-none">
                  {step.number}
                </span>
                <div className="w-11 h-11 rounded-xl bg-[var(--color-caramel)]/15 flex items-center justify-center text-[var(--color-caramel)] font-bold text-sm mb-5">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--color-cream)] mb-1">{step.title}</h3>
                <p className="text-sm text-[var(--color-mocha)]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-wide uppercase text-[var(--color-caramel)] mb-3">
              Pricing
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
              Invest in Loyalty
            </h2>
            <p className="text-lg text-[var(--color-mocha)] max-w-xl mx-auto">
              Start free for 14 days. No credit card required. Cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                  plan.popular
                    ? "bg-[var(--color-espresso)] border-[var(--color-espresso)] text-[var(--color-cream)] shadow-2xl shadow-[var(--color-espresso)]/20 scale-[1.03]"
                    : "bg-white border-[var(--color-latte)] hover:border-[var(--color-caramel)]/40 hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--color-caramel)] text-[var(--color-espresso)] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                )}

                <h3
                  className={`text-lg font-bold ${plan.popular ? "text-[var(--color-cream)]" : "text-[var(--color-espresso)]"}`}
                >
                  {plan.name}
                </h3>

                <div className="mt-4 mb-2 flex items-baseline gap-1">
                  <span className="text-5xl font-black">{plan.price}</span>
                  <span
                    className={`text-base ${plan.popular ? "text-[var(--color-mocha)]" : "text-[var(--color-mocha)]"}`}
                  >
                    {plan.period}
                  </span>
                </div>

                <p
                  className={`text-sm mb-7 ${plan.popular ? "text-[var(--color-mocha)]" : "text-[var(--color-mocha)]"}`}
                >
                  {plan.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="text-sm flex items-center gap-2.5">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          plan.popular
                            ? "bg-[var(--color-caramel)]/20 text-[var(--color-caramel)]"
                            : "bg-emerald-100 text-emerald-600"
                        }`}
                      >
                        &#10003;
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="/signup"
                  className={`block text-center py-3.5 rounded-full font-semibold text-sm transition ${
                    plan.popular
                      ? "bg-[var(--color-caramel)] hover:bg-[var(--color-caramel)]/90 text-[var(--color-espresso)]"
                      : "bg-[var(--color-espresso)] hover:bg-[var(--color-dark)] text-[var(--color-cream)]"
                  }`}
                >
                  Start Free Trial
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
