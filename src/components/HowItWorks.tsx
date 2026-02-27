export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Check your eligibility",
      description: "Answer 3 quick questions about your situation. We'll instantly show you which benefits you qualify for and how much you could receive.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      number: "2",
      title: "Get your action plan",
      description: "Receive a personalized checklist with exactly which grants to apply for, expected amounts, and all the documents you'll need.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      number: "3",
      title: "Claim with confidence",
      description: "Follow our step-by-step English guides to submit your applications. No Dutch required—we translate everything you need.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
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
