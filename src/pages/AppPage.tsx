import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { logOut } from '../lib/firebase'

interface LevelData {
  level: number
  emoji: string
  title: string
  description: string
  items: {
    title: string
    description: string
    steps: string[]
  }[]
  amount: string
}

const levelsData: LevelData[] = [
  {
    level: 1,
    emoji: "✈️",
    title: "Landed",
    description: "Essential first steps after arriving in the Netherlands",
    items: [
      {
        title: "Get your BSN number",
        description: "Your Burgerservicenummer (BSN) is required for everything in the Netherlands.",
        steps: [
          "Book an appointment at your local gemeente (municipality)",
          "Bring your passport, rental contract, and birth certificate",
          "The appointment takes about 15 minutes",
          "You'll receive your BSN on the spot or by mail within a week"
        ]
      },
      {
        title: "Open a Dutch bank account",
        description: "Required for receiving benefits and salary.",
        steps: [
          "Choose a bank: ING, ABN AMRO, or Rabobank are popular choices",
          "Most banks allow online applications for EU citizens",
          "You'll need your BSN, ID, and proof of address",
          "Consider Bunq or N26 for faster digital-only options"
        ]
      },
      {
        title: "Activate your DigiD",
        description: "Your digital identity for all government services.",
        steps: [
          "Go to digid.nl and click 'Aanvragen' (Apply)",
          "Enter your BSN and personal details",
          "You'll receive a letter with activation code within 3 days",
          "Download the DigiD app for easy login"
        ]
      }
    ],
    amount: "€0"
  },
  {
    level: 2,
    emoji: "💳",
    title: "Foundations",
    description: "Set up your student finance and transport",
    items: [
      {
        title: "Apply for DUO Student Finance",
        description: "Get up to €300/month as a loan with 0% interest while studying.",
        steps: [
          "Log in to duo.nl with your DigiD",
          "Navigate to 'Studiefinanciering aanvragen'",
          "Select your education institution and course",
          "Choose your loan amount (you can adjust monthly)",
          "Submit and receive confirmation within 2 weeks"
        ]
      },
      {
        title: "Get your OV-chipkaart",
        description: "Free public transport with student travel product.",
        steps: [
          "Order a personal OV-chipkaart at ov-chipkaart.nl",
          "Once you have DUO finance, apply for 'studentenreisproduct'",
          "Choose week or weekend travel (free in your chosen period)",
          "Link it to your OV-chipkaart via DUO portal",
          "50% discount during the other period"
        ]
      }
    ],
    amount: "+€300/mo"
  },
  {
    level: 3,
    emoji: "🏥",
    title: "Healthcare",
    description: "Health insurance and healthcare allowance",
    items: [
      {
        title: "Get Dutch health insurance",
        description: "Mandatory for everyone living in the Netherlands.",
        steps: [
          "Compare prices at zorgwijzer.nl or independer.nl",
          "Basic package costs around €120-140/month",
          "Consider student insurers like OHRA or Ditzo",
          "Sign up within 4 months of getting your BSN",
          "Keep proof of enrollment for Zorgtoeslag application"
        ]
      },
      {
        title: "Claim Zorgtoeslag",
        description: "Healthcare allowance of up to €120/month.",
        steps: [
          "Log in to toeslagen.nl with DigiD",
          "Click 'Zorgtoeslag aanvragen'",
          "Enter your income estimate for the year",
          "Add your Dutch bank account (IBAN)",
          "Submit - you'll receive monthly payments"
        ]
      }
    ],
    amount: "+€120/mo"
  },
  {
    level: 4,
    emoji: "🏠",
    title: "Housing",
    description: "Rent subsidy for your accommodation",
    items: [
      {
        title: "Apply for Huurtoeslag",
        description: "Rent allowance of up to €107/month.",
        steps: [
          "Check eligibility: rent must be under €808/month",
          "You must be 18+ and registered at your address",
          "Log in to toeslagen.nl with DigiD",
          "Click 'Huurtoeslag aanvragen'",
          "Enter your rent amount and landlord details",
          "Provide proof of rent (contract or specification)"
        ]
      }
    ],
    amount: "+€107/mo"
  },
  {
    level: 5,
    emoji: "🎓",
    title: "Optimized",
    description: "Advanced benefits and tax returns",
    items: [
      {
        title: "File your tax return",
        description: "Get money back from taxes paid on part-time work.",
        steps: [
          "Wait until April when tax season opens",
          "Log in to belastingdienst.nl with DigiD",
          "Use 'Aangifte inkomstenbelasting'",
          "Most fields are pre-filled",
          "Students often get refunds of €200-500"
        ]
      },
      {
        title: "Additional scholarships",
        description: "University-specific and EU grants.",
        steps: [
          "Check your university's scholarship page",
          "Look into Erasmus+ grants for exchange",
          "Holland Scholarship for non-EU students",
          "StuNed for Indonesian students",
          "Check nuffic.nl for full list"
        ]
      }
    ],
    amount: "+€50/mo"
  }
]

export default function AppPage() {
  const { user } = useAuth()
  const [expandedLevel, setExpandedLevel] = useState<number | null>(1)
  const [completedItems, setCompletedItems] = useState<Set<string>>(
    () => new Set(JSON.parse(localStorage.getItem('completedItems') || '[]'))
  )

  const toggleItem = (key: string) => {
    setCompletedItems((prev) => {
      const next = new Set(prev)
      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }
      localStorage.setItem('completedItems', JSON.stringify([...next]))
      return next
    })
  }

  const handleLogout = async () => {
    await logOut()
  }

  const getLevelProgress = (level: LevelData) => {
    const totalItems = level.items.length
    const completedCount = level.items.filter((_, idx) =>
      completedItems.has(`${level.level}-${idx}`)
    ).length
    return { completed: completedCount, total: totalItems }
  }

  return (
    <div className="min-h-screen bg-surface-light">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface-light/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center text-xl font-bold">
              <span className="text-surface-dark">Grant</span>
              <span className="text-brand-green">Grab</span>
            </Link>

            <div className="flex items-center gap-4">
              <button
                onClick={handleLogout}
                className="text-sm text-surface-dark/60 hover:text-surface-dark transition-colors"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-surface-dark mb-2">
            Welcome back, {user?.displayName?.split(' ')[0]}!
          </h1>
          <p className="text-surface-dark/60">
            Work through each level to maximize your benefits. Click on a level to see the detailed guides.
          </p>
        </div>

        {/* Progress Overview */}
        <div className="bg-white border border-border rounded-card p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-surface-dark">Your Progress</h2>
            <span className="text-brand-green font-bold">
              {completedItems.size} / {levelsData.reduce((acc, l) => acc + l.items.length, 0)} tasks completed
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <div
              className="bg-brand-green rounded-full h-3 transition-all"
              style={{
                width: `${(completedItems.size / levelsData.reduce((acc, l) => acc + l.items.length, 0)) * 100}%`
              }}
            />
          </div>
        </div>

        {/* Levels */}
        <div className="space-y-4">
          {levelsData.map((level) => {
            const progress = getLevelProgress(level)
            const isExpanded = expandedLevel === level.level
            const isComplete = progress.completed === progress.total

            return (
              <div
                key={level.level}
                className={`border rounded-card overflow-hidden transition-all ${
                  isComplete
                    ? 'border-brand-green bg-brand-green/5'
                    : 'border-border bg-white'
                }`}
              >
                {/* Level Header */}
                <button
                  onClick={() => setExpandedLevel(isExpanded ? null : level.level)}
                  className="w-full p-5 flex items-center gap-4 text-left hover:bg-surface-light/50 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                    isComplete ? 'bg-brand-green/10' : 'bg-gray-100'
                  }`}>
                    {isComplete ? '✓' : level.emoji}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-semibold uppercase tracking-wider ${
                        isComplete ? 'text-brand-green' : 'text-surface-dark/40'
                      }`}>
                        Level {level.level}
                      </span>
                      <span className="text-xs text-surface-dark/40">
                        {progress.completed}/{progress.total} completed
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-surface-dark">
                      {level.emoji} {level.title}
                    </h3>
                    <p className="text-sm text-surface-dark/60">{level.description}</p>
                  </div>

                  <div className="text-right">
                    <span className={`text-lg font-bold ${
                      isComplete ? 'text-brand-green' : 'text-surface-dark/30'
                    }`}>
                      {level.amount}
                    </span>
                  </div>

                  <svg
                    className={`w-5 h-5 text-surface-dark/40 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Level Content */}
                {isExpanded && (
                  <div className="border-t border-border p-5 space-y-4">
                    {level.items.map((item, idx) => {
                      const itemKey = `${level.level}-${idx}`
                      const isItemComplete = completedItems.has(itemKey)

                      return (
                        <div
                          key={idx}
                          className={`border rounded-lg p-4 transition-all ${
                            isItemComplete
                              ? 'border-brand-green/30 bg-brand-green/5'
                              : 'border-border bg-surface-light/50'
                          }`}
                        >
                          <div className="flex items-start gap-3 mb-3">
                            <button
                              onClick={() => toggleItem(itemKey)}
                              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                                isItemComplete
                                  ? 'border-brand-green bg-brand-green text-white'
                                  : 'border-border hover:border-brand-green'
                              }`}
                            >
                              {isItemComplete && (
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </button>
                            <div>
                              <h4 className={`font-semibold ${
                                isItemComplete ? 'text-brand-green' : 'text-surface-dark'
                              }`}>
                                {item.title}
                              </h4>
                              <p className="text-sm text-surface-dark/60">{item.description}</p>
                            </div>
                          </div>

                          <div className="ml-9 space-y-2">
                            {item.steps.map((step, stepIdx) => (
                              <div key={stepIdx} className="flex items-start gap-2 text-sm">
                                <span className="text-brand-green font-medium">{stepIdx + 1}.</span>
                                <span className="text-surface-dark/70">{step}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Total Potential */}
        <div className="mt-8 bg-surface-dark text-white rounded-card p-6 text-center">
          <p className="text-white/60 mb-2">Total potential monthly benefits</p>
          <p className="text-4xl font-bold text-brand-green-light">€527/month</p>
          <p className="text-white/60 mt-2">Complete all levels to unlock your full benefits</p>
        </div>
      </main>
    </div>
  )
}
