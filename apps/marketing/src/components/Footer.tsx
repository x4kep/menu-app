export function Footer() {
  return (
    <footer className="bg-[var(--color-espresso)] pt-20 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* CTA Banner */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-cream)] mb-4">
            Ready to brew loyalty?
          </h2>
          <p className="text-[var(--color-mocha)] mb-8 max-w-md mx-auto">
            Join hundreds of cafes already using CVET to turn first-time visitors into
            lifelong regulars.
          </p>
          <a
            href="/signup"
            className="inline-block px-8 py-3.5 bg-[var(--color-caramel)] hover:bg-[var(--color-caramel)]/90 text-[var(--color-espresso)] rounded-full font-semibold transition"
          >
            Start Your Free Trial
          </a>
        </div>

        {/* Footer Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-full bg-[var(--color-caramel)]/20 flex items-center justify-center text-[var(--color-caramel)] font-bold text-xs">
                CV
              </span>
              <span className="text-lg font-bold text-[var(--color-cream)]">CVET</span>
            </div>
            <p className="text-sm text-[var(--color-mocha)] leading-relaxed">
              The premium loyalty platform built for cafes that care about their customers.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[var(--color-cream)] text-sm mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-mocha)]">
              <li>
                <a href="#features" className="hover:text-[var(--color-caramel)] transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[var(--color-caramel)] transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  Integrations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  API Docs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[var(--color-cream)] text-sm mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-mocha)]">
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[var(--color-cream)] text-sm mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-mocha)]">
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[var(--color-caramel)] transition">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[var(--color-mocha)]">
            &copy; 2026 CVET. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-[var(--color-mocha)]">
            <a href="#" className="hover:text-[var(--color-caramel)] transition">
              Twitter
            </a>
            <a href="#" className="hover:text-[var(--color-caramel)] transition">
              Instagram
            </a>
            <a href="#" className="hover:text-[var(--color-caramel)] transition">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
