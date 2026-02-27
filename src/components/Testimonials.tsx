export default function Testimonials() {
  const testimonials = [
    {
      quote: "I had no idea I was eligible for Zorgtoeslag. GrantGrab walked me through everything step by step. Now I get €120 back every month!",
      name: "Lena K.",
      flag: "🇩🇪",
      location: "Berlin → Amsterdam",
      amount: "+€120/mo",
    },
    {
      quote: "The DUO loan guide was a game-changer. I was intimidated by all the Dutch paperwork, but this made it so easy. Highly recommend!",
      name: "Marco S.",
      flag: "🇮🇹",
      location: "Rome → Rotterdam",
      amount: "+€300/mo",
    },
    {
      quote: "Finally claimed my Huurtoeslag after months of putting it off. The step-by-step English guides made it actually doable.",
      name: "Sofia R.",
      flag: "🇪🇸",
      location: "Madrid → Utrecht",
      amount: "+€107/mo",
    },
  ]

  return (
    <section className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-surface-dark mb-4">
          Students just like you
        </h2>
        <p className="text-center text-surface-dark/60 mb-12 max-w-2xl mx-auto">
          Hear from international students who stopped leaving money on the table.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-surface-light border border-border rounded-card p-6 hover:shadow-lg transition-shadow"
            >
              {/* Quote */}
              <p className="text-surface-dark/80 leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-surface-dark">{testimonial.name}</p>
                  <p className="text-sm text-surface-dark/50 flex items-center gap-1">
                    <span>{testimonial.flag}</span>
                    <span>{testimonial.location}</span>
                  </p>
                </div>
                <span className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm font-semibold">
                  {testimonial.amount}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
