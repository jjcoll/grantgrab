export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Get instant access",
      description: "Sign up and unlock our complete guide with step-by-step instructions for every Dutch student benefit available to you.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
    {
      number: "2",
      title: "Follow level-by-level",
      description: "Work through 5 levels—from getting your BSN to claiming housing benefits. Each task has a detailed guide in plain English.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      number: "3",
      title: "Collect your benefits",
      description: "Complete each checklist item and watch your monthly income grow. Track your progress as you unlock up to €527/month.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="how-it-works" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-surface-dark mb-4">
          How it works
        </h2>
        <p className="text-center text-surface-dark/60 mb-16 max-w-2xl mx-auto">
          From confused to collecting in three simple steps.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              {/* Number Badge */}
              <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-green text-white rounded-full text-xl font-bold mb-6">
                {step.number}
              </div>

              {/* Icon */}
              <div className="flex justify-center mb-4 text-brand-green">
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-surface-dark mb-3">
                {step.title}
              </h3>
              <p className="text-surface-dark/60 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
