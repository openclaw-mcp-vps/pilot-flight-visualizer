export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-24 max-w-4xl mx-auto">
        <div className="mb-4 inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff]">
          For Aviation Professionals
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Interactive Flight Tracking
          <span className="block text-[#58a6ff]">for Pilots Who Demand More</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mb-8">
          Analyze routes, overlay real-time weather, and review aircraft performance — all in one professional-grade visualization platform built for commercial pilots, instructors, and aviation schools.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-lg"
          >
            Start for $29/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-lg"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 text-center">
          {[
            { label: "Route Analysis", icon: "✈" },
            { label: "Weather Overlay", icon: "⛅" },
            { label: "Performance Data", icon: "📊" }
          ].map((f) => (
            <div key={f.label} className="flex flex-col items-center gap-2">
              <span className="text-3xl">{f.icon}</span>
              <span className="text-sm text-[#8b949e]">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-4 py-16 max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Professional</div>
          <div className="text-5xl font-bold text-white mb-1">$29</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Interactive route & map visualization",
              "Real-time weather data overlay",
              "Aircraft performance analytics",
              "Unlimited flight log imports",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-4">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-4 py-16 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "What flight data formats are supported?",
              a: "We support standard aviation formats including GPX, KML, and CSV exports from popular EFB apps like ForeFlight, Garmin Pilot, and FlyQ."
            },
            {
              q: "Is this suitable for flight schools?",
              a: "Absolutely. Flight instructors and aviation schools use Pilot Flight Visualizer to debrief students, review cross-country routes, and analyze performance trends across multiple pilots."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. You can cancel at any time from your account dashboard. You'll retain access until the end of your billing period with no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center py-8 text-[#8b949e] text-sm border-t border-[#21262d]">
        © {new Date().getFullYear()} Pilot Flight Visualizer. All rights reserved.
      </footer>
    </main>
  );
}
