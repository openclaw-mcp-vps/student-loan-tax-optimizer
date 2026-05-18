export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For recent graduates with multiple loans
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Optimize Student Loan Payments for{' '}
          <span className="text-[#58a6ff]">Maximum Tax Benefits</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Calculate the optimal payment strategy across all your loans to maximize deductions and minimize total interest paid.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Optimizing — $8/mo
        </a>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { title: 'Multi-Loan Analysis', desc: 'Compare federal, private, and refinanced loans side by side' },
          { title: 'Tax Deduction Engine', desc: 'Maximize your $2,500 student loan interest deduction' },
          { title: 'Payment Scenarios', desc: 'Model avalanche, snowball, and hybrid payoff strategies' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <h3 className="text-white font-semibold text-sm mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-xs">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$8</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-2 mb-8">
            {[
              'Unlimited loan portfolios',
              'Real-time tax optimization',
              'Payment scenario modeling',
              'Calculation history & exports',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the tax optimization work?',
              a: 'Our engine analyzes your loan balances, interest rates, and income to calculate which payment allocation maximizes your IRS student loan interest deduction (up to $2,500/year) while minimizing total interest paid.',
            },
            {
              q: 'Does it work with both federal and private loans?',
              a: 'Yes. You can add any combination of federal, private, and refinanced loans. The optimizer accounts for different interest rates, terms, and tax-deductibility rules for each loan type.',
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Absolutely. Cancel your subscription at any time with no fees or penalties. Your data remains accessible until the end of your billing period.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        © {new Date().getFullYear()} Student Loan Tax Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
