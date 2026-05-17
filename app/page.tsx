export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          GDPR-Safe Auto-Fill
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-fill forms.<br />
          <span className="text-[#58a6ff]">Your data never leaves your device.</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          FormShield is a browser extension that fills forms instantly using AES-256 encrypted data stored only on your machine — fully GDPR compliant, zero cloud exposure.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get FormShield — $8/mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">Cancel anytime. Works on Chrome & Firefox.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {[
          { icon: "🔒", title: "Local Encryption", desc: "AES-256 encrypted vault stored only on your device." },
          { icon: "⚡", title: "One-Click Fill", desc: "Fill any form field in milliseconds, no typing needed." },
          { icon: "🇪🇺", title: "GDPR Compliant", desc: "No personal data sent to servers. Fully regulation-ready." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-sm text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$8</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              "Unlimited form profiles",
              "AES-256 local encryption",
              "Encrypted cloud backup (optional)",
              "Chrome & Firefox support",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
          <p className="mt-3 text-xs text-[#484f58]">Secure checkout via Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Is my data really never sent to the cloud?",
              a: "By default, all personal data is encrypted and stored locally on your device only. Optional encrypted cloud backup uses zero-knowledge encryption — we never see your data."
            },
            {
              q: "Which browsers are supported?",
              a: "FormShield works on Google Chrome and Mozilla Firefox. Edge support is coming soon."
            },
            {
              q: "How does GDPR compliance work?",
              a: "Since personal data stays on your device and is never transmitted unencrypted, FormShield meets GDPR requirements for data minimization and local processing."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-8 text-xs text-[#484f58]">
        © {new Date().getFullYear()} FormShield. All rights reserved.
      </footer>
    </main>
  );
}
