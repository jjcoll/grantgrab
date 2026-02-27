export default function Levels() {
  const levels = [
    {
      level: 1,
      emoji: "✈️",
      title: "Landed",
      items: ["BSN number", "Dutch bank account", "DigiD activated"],
      amount: "€0",
      active: true,
    },
    {
      level: 2,
      emoji: "💳",
      title: "Foundations",
      items: ["DUO student finance", "OV-chipkaart setup"],
      amount: "+€300/mo",
      active: false,
    },
    {
      level: 3,
      emoji: "🏥",
      title: "Healthcare",
      items: ["Health insurance", "Zorgtoeslag claim"],
      amount: "+€120/mo",
      active: false,
    },
    {
      level: 4,
      emoji: "🏠",
      title: "Housing",
      items: ["Huurtoeslag application", "Housing allowance"],
      amount: "+€107/mo",
      active: false,
    },
    {
      level: 5,
      emoji: "🎓",
      title: "Optimized",
      items: ["Tax returns", "Additional grants", "Part-time work benefits"],
      amount: "+€50/mo",
      active: false,
    },
  ]

  return (
    <section className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-surface-dark mb-4">
          The 5 Levels
        </h2>
        <p className="text-center text-surface-dark/60 mb-12">
          Your roadmap from confused newcomer to benefits maximizer.
        </p>

        <div className="space-y-4">
          {levels.map((level) => (
            <div
              key={level.level}
              className={`relative border rounded-card p-5 transition-all ${
                level.active
                  ? 'border-brand-green bg-brand-green/5 shadow-md'
                  : 'border-border bg-surface-light/50 opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Emoji & Level */}
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                    level.active ? 'bg-brand-green/10' : 'bg-gray-100'
                  }`}>
                    {level.active ? level.emoji : '🔒'}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-semibold uppercase tracking-wider ${
                      level.active ? 'text-brand-green' : 'text-surface-dark/40'
                    }`}>
                      Level {level.level}
                    </span>
                  </div>
                  <h3 className={`text-lg font-bold mb-2 ${
                    level.active ? 'text-surface-dark' : 'text-surface-dark/50'
                  }`}>
                    {level.emoji} {level.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {level.items.map((item) => (
                      <li
                        key={item}
                        className={`text-sm px-2 py-1 rounded ${
                          level.active
                            ? 'bg-white text-surface-dark/70'
                            : 'bg-gray-100 text-surface-dark/40'
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Amount */}
                <div className={`flex-shrink-0 text-right ${
                  level.active ? 'text-brand-green' : 'text-surface-dark/30'
                }`}>
                  <span className="text-lg font-bold">{level.amount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
