const features = [
  {
    title: "Loyalty Points",
    description:
      "Every coffee, every pastry, every visit adds up. Customers earn points automatically and redeem them for rewards they actually want.",
    icon: "P",
    accent: "bg-[var(--color-caramel)]/15 text-[var(--color-caramel)]",
    tagline: "Every coffee counts",
  },
  {
    title: "Daily Streaks",
    description:
      "Consecutive visits unlock bonus multipliers and exclusive rewards. The longer the streak, the bigger the perks.",
    icon: "S",
    accent: "bg-amber-100 text-amber-700",
    tagline: "Come back, get more",
  },
  {
    title: "Digital Stamp Card",
    description:
      "The classic buy-10-get-1-free, beautifully digitized. No lost cards, no forgotten stamps. It just works.",
    icon: "T",
    accent: "bg-orange-100 text-orange-700",
    tagline: "The classic, upgraded",
  },
  {
    title: "Daily Spin Wheel",
    description:
      "A daily mini-game that gives customers a reason to open the app every morning. Free drinks, discounts, bonus points.",
    icon: "W",
    accent: "bg-rose-100 text-rose-700",
    tagline: "A reason to open the app",
  },
  {
    title: "Pre-Order & Skip Line",
    description:
      "Customers order ahead, pay in-app, and walk straight to pickup. Less waiting, faster service, happier mornings.",
    icon: "Q",
    accent: "bg-emerald-100 text-emerald-700",
    tagline: "Order ahead",
  },
  {
    title: "Smart Notifications",
    description:
      "Personalized push notifications based on habits and preferences. The right message, at the right time, to the right person.",
    icon: "N",
    accent: "bg-sky-100 text-sky-700",
    tagline: "Right message, right time",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-wide uppercase text-[var(--color-caramel)] mb-3">
            Built for cafes
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Six Tools, One App
          </h2>
          <p className="text-lg text-[var(--color-mocha)] max-w-2xl mx-auto leading-relaxed">
            Everything your cafe needs to build loyalty, increase visits, and delight customers
            — from their very first cup.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-7 rounded-2xl bg-white border border-[var(--color-latte)] hover:border-[var(--color-caramel)]/40 hover:shadow-lg hover:shadow-[var(--color-caramel)]/5 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className={`w-12 h-12 rounded-xl ${feature.accent} flex items-center justify-center text-lg font-bold`}
                >
                  {feature.icon}
                </div>
                <span className="text-[11px] font-medium text-[var(--color-mocha)] bg-[var(--color-latte)]/60 px-3 py-1 rounded-full">
                  {feature.tagline}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2 text-[var(--color-espresso)]">
                {feature.title}
              </h3>
              <p className="text-sm text-[var(--color-mocha)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
