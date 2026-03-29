export function Hero() {
  return (
    <section className="pt-36 pb-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Copy */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-latte)] text-[var(--color-mocha)] text-xs font-semibold tracking-wide uppercase mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--color-caramel)]" />
            Loyalty platform for cafes
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
            Every Visit,
            <br />
            <span className="text-[var(--color-caramel)]">Rewarded</span>
          </h1>

          <p className="text-lg md:text-xl text-[var(--color-mocha)] leading-relaxed mb-6 max-w-lg">
            The all-in-one loyalty app that turns first-time visitors into lifelong regulars.
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[var(--color-espresso)] mb-10">
            <span>Points</span>
            <span className="text-[var(--color-caramel)]">&middot;</span>
            <span>Rewards</span>
            <span className="text-[var(--color-caramel)]">&middot;</span>
            <span>Daily Offers</span>
            <span className="text-[var(--color-caramel)]">&middot;</span>
            <span>Free Spins</span>
            <span className="text-[var(--color-caramel)]">&middot;</span>
            <span>Skip the Line</span>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="/signup"
              className="px-8 py-3.5 bg-[var(--color-espresso)] hover:bg-[var(--color-dark)] text-[var(--color-cream)] rounded-full text-base font-semibold transition shadow-lg shadow-[var(--color-espresso)]/20"
            >
              Start Free Trial
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-3.5 border-2 border-[var(--color-espresso)]/15 hover:border-[var(--color-espresso)]/30 rounded-full text-base font-semibold text-[var(--color-espresso)] transition"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Right: App Preview Mockup */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Phone shell */}
          <div className="relative w-[280px] h-[560px] bg-[var(--color-espresso)] rounded-[40px] p-3 shadow-2xl shadow-[var(--color-espresso)]/30">
            {/* Screen */}
            <div className="w-full h-full bg-[var(--color-cream)] rounded-[30px] overflow-hidden flex flex-col">
              {/* Status bar */}
              <div className="flex justify-between items-center px-6 pt-4 pb-2 text-[10px] font-semibold text-[var(--color-mocha)]">
                <span>9:41</span>
                <div className="flex gap-1">
                  <div className="w-3.5 h-2 rounded-sm bg-[var(--color-mocha)]/40" />
                  <div className="w-3 h-2 rounded-sm bg-[var(--color-mocha)]/40" />
                </div>
              </div>

              {/* App header */}
              <div className="px-5 pt-3 pb-4">
                <p className="text-[10px] text-[var(--color-mocha)] font-medium">Good morning</p>
                <p className="text-base font-bold text-[var(--color-espresso)]">Sarah K.</p>
              </div>

              {/* Points card */}
              <div className="mx-4 p-4 rounded-2xl bg-[var(--color-espresso)] text-[var(--color-cream)]">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-[var(--color-caramel)] font-semibold">
                      Your Points
                    </p>
                    <p className="text-3xl font-bold mt-1">2,450</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[var(--color-caramel)]/20 flex items-center justify-center text-[var(--color-caramel)] text-xs">
                    C
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10">
                  <div className="w-3/4 h-full rounded-full bg-[var(--color-caramel)]" />
                </div>
                <p className="text-[9px] text-[var(--color-caramel)] mt-1.5">550 to next reward</p>
              </div>

              {/* Daily streak */}
              <div className="mx-4 mt-3 p-3 rounded-xl bg-[var(--color-latte)]">
                <p className="text-[9px] font-semibold text-[var(--color-espresso)] mb-2">
                  Daily Streak: 7 days
                </p>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                    <div
                      key={d}
                      className="w-5 h-5 rounded-full bg-[var(--color-caramel)] flex items-center justify-center text-[7px] font-bold text-white"
                    >
                      {d}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
                {[
                  { label: "Spin", icon: "S" },
                  { label: "Order", icon: "O" },
                  { label: "Stamps", icon: "T" },
                ].map((a) => (
                  <div
                    key={a.label}
                    className="bg-white rounded-xl p-2.5 text-center shadow-sm"
                  >
                    <div className="w-7 h-7 rounded-full bg-[var(--color-caramel)]/15 text-[var(--color-caramel)] text-[10px] font-bold flex items-center justify-center mx-auto mb-1">
                      {a.icon}
                    </div>
                    <p className="text-[8px] font-semibold text-[var(--color-espresso)]">
                      {a.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom spacer */}
              <div className="flex-1" />
              <div className="mx-auto mb-3 w-24 h-1 rounded-full bg-[var(--color-espresso)]/15" />
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -left-4 top-24 bg-white rounded-2xl p-4 shadow-xl shadow-black/5 border border-[var(--color-latte)]">
            <p className="text-2xl font-bold text-[var(--color-espresso)]">+50</p>
            <p className="text-[10px] text-[var(--color-mocha)] font-medium">Points earned</p>
          </div>

          {/* Floating notification */}
          <div className="absolute -right-2 bottom-32 bg-white rounded-2xl px-4 py-3 shadow-xl shadow-black/5 border border-[var(--color-latte)] max-w-[180px]">
            <p className="text-[10px] font-bold text-[var(--color-espresso)]">Free Latte unlocked!</p>
            <p className="text-[9px] text-[var(--color-mocha)]">Redeem at your next visit</p>
          </div>
        </div>
      </div>
    </section>
  );
}
