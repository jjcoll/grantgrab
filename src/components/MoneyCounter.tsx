export default function MoneyCounter() {
  const digits = ['5', '2', '7']

  const benefits = [
    { name: 'DUO', amount: '€300', description: 'Student finance' },
    { name: 'Zorgtoeslag', amount: '€120', description: 'Healthcare allowance' },
    { name: 'Huurtoeslag', amount: '€107', description: 'Rent subsidy' },
  ]

  return (
    <section id="benefits" className="bg-surface-dark py-20 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <p className="text-white/60 uppercase tracking-wider text-sm font-semibold mb-4">
          Average unclaimed benefits per month
        </p>

        {/* Slot Machine Display */}
        <div className="flex items-center justify-center gap-2 mb-12">
          <span className="text-5xl md:text-7xl font-bold text-white">€</span>
          {digits.map((digit, index) => (
            <div
              key={index}
              className="bg-surface-dark border-2 border-white/20 rounded-lg w-16 h-20 md:w-24 md:h-28 flex items-center justify-center shadow-lg"
            >
              <span className="text-5xl md:text-7xl font-bold text-brand-green-light">
                {digit}
              </span>
            </div>
          ))}
        </div>

        {/* Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.name}
              className="bg-white/5 border border-white/10 rounded-card p-6"
            >
              <p className="text-3xl font-bold text-white mb-1">{benefit.amount}</p>
              <p className="text-brand-green-light font-semibold">{benefit.name}</p>
              <p className="text-white/50 text-sm mt-1">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
