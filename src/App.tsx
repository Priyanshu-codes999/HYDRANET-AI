import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BellRing,
  BrainCircuit,
  CloudSun,
  Droplets,
  Moon,
  PencilLine,
  SunMedium,
  Target,
  TimerReset,
  Waves,
  Zap,
} from 'lucide-react'
import { AddWaterFab } from './components/AddWaterFab'
import { BadgeStrip } from './components/BadgeStrip'
import { BottomNav } from './components/BottomNav'
import { CircularProgress } from './components/CircularProgress'
import { EmptyState } from './components/EmptyState'
import { LoadingSkeleton } from './components/LoadingSkeleton'
import { MascotCard } from './components/MascotCard'
import { Sidebar, type AppView } from './components/Sidebar'
import { Toast } from './components/Toast'
import { WaterGraph } from './components/WaterGraph'

const weeklyData = [
  { day: 'Mon', intake: 2200, goal: 2800 },
  { day: 'Tue', intake: 2450, goal: 2800 },
  { day: 'Wed', intake: 2100, goal: 2800 },
  { day: 'Thu', intake: 2900, goal: 2800 },
  { day: 'Fri', intake: 2600, goal: 2800 },
  { day: 'Sat', intake: 3050, goal: 2800 },
  { day: 'Sun', intake: 2350, goal: 2800 },
]

const stats = [
  { label: 'Hydration Score', value: '92%', icon: Target, detail: 'Elite balance today' },
  { label: 'Current Streak', value: '7 days', icon: Zap, detail: 'Two away from a new badge' },
  { label: 'Smart Reminders', value: '4 active', icon: BellRing, detail: 'Next nudge in 18 min' },
]

const profileFields = [
  { label: 'Weight', value: '72 kg' },
  { label: 'Age', value: '29' },
  { label: 'Activity', value: 'Moderate' },
  { label: 'Climate', value: 'Warm urban' },
]

function App() {
  const [activeView, setActiveView] = useState<AppView>('dashboard')
  const [intake, setIntake] = useState(1950)
  const [goal] = useState(2800)
  const [fabOpen, setFabOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [isToastVisible, setIsToastVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(true)
  const [hasLogs] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isToastVisible) return
    const timer = window.setTimeout(() => setIsToastVisible(false), 2200)
    return () => window.clearTimeout(timer)
  }, [isToastVisible])

  const hydrationScore = useMemo(() => Math.min(Math.round((intake / goal) * 100), 100), [intake, goal])

  const handleAddWater = (amount: number) => {
    setIntake((current) => current + amount)
    setFabOpen(false)
    setToastMessage(`Added ${amount >= 1000 ? `${amount / 1000}L` : `${amount}ml`} to your day`)
    setIsToastVisible(true)
  }

  const shellClasses = darkMode
    ? 'min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(103,232,249,0.16),transparent_28%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.16),transparent_26%),linear-gradient(135deg,#020617_0%,#0f172a_35%,#082f49_100%)] text-white'
    : 'min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(186,230,253,0.95),transparent_24%),radial-gradient(circle_at_top_right,rgba(224,242,254,0.95),transparent_30%),linear-gradient(180deg,#f8fdff_0%,#ecfeff_40%,#eff6ff_100%)] text-slate-900'

  return (
    <div className={shellClasses}>
      <Toast message={toastMessage} visible={isToastVisible} />

      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 p-4 pb-28 lg:p-6 lg:pb-6">
        <Sidebar activeView={activeView} onChange={setActiveView} />

        <main className="flex-1">
          <div className={`rounded-[36px] border p-4 shadow-[0_30px_100px_rgba(15,23,42,0.18)] backdrop-blur-3xl sm:p-6 lg:p-8 ${darkMode ? 'border-white/15 bg-white/8' : 'border-white/70 bg-white/55'}`}>
            <header className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className={`text-sm uppercase tracking-[0.32em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>AI Hydration Companion</p>
                <h1 className="mt-3 text-3xl font-semibold md:text-4xl">Hello Maya, your body is asking for better flow.</h1>
                <p className={`mt-2 max-w-2xl text-sm md:text-base ${darkMode ? 'text-sky-100/75' : 'text-slate-600'}`}>AUTO Hydrate ML predicts your hydration demand using activity, weather, and routine patterns — then nudges you with delightful precision.</p>
              </div>

              <div className="flex items-center gap-3 self-start md:self-auto">
                <button
                  onClick={() => setDarkMode((value) => !value)}
                  className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium transition ${darkMode ? 'border-white/15 bg-white/10 text-white hover:bg-white/14' : 'border-sky-100 bg-white/70 text-slate-900 hover:bg-white'}`}
                >
                  {darkMode ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {darkMode ? 'Light mode' : 'Dark mode'}
                </button>
                <div className={`rounded-2xl border px-4 py-3 ${darkMode ? 'border-white/15 bg-white/10 text-sky-100' : 'border-sky-100 bg-white/70 text-slate-700'}`}>
                  <p className="text-xs uppercase tracking-[0.2em]">Weather Sync</p>
                  <div className="mt-1 flex items-center gap-2 text-sm font-medium">
                    <CloudSun className="h-4 w-4 text-cyan-400" />
                    31°C • High heat index
                  </div>
                </div>
              </div>
            </header>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="pt-6"
              >
                {isLoading ? <LoadingSkeleton /> : activeView === 'dashboard' ? (
                  <DashboardView darkMode={darkMode} intake={intake} goal={goal} hydrationScore={hydrationScore} hasLogs={hasLogs} />
                ) : activeView === 'insights' ? (
                  <InsightsView darkMode={darkMode} hydrationScore={hydrationScore} intake={intake} goal={goal} />
                ) : (
                  <ProfileView darkMode={darkMode} darkModeEnabled={darkMode} onToggleDarkMode={() => setDarkMode((value) => !value)} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <AddWaterFab open={fabOpen} onToggle={() => setFabOpen((value) => !value)} onAdd={handleAddWater} />
      <BottomNav activeView={activeView} onChange={setActiveView} />
    </div>
  )
}

function DashboardView({
  darkMode,
  intake,
  goal,
  hydrationScore,
  hasLogs,
}: {
  darkMode: boolean
  intake: number
  goal: number
  hydrationScore: number
  hasLogs: boolean
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-6">
        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassCard darkMode={darkMode} className="flex items-center justify-center p-6">
            <CircularProgress value={intake} goal={goal} />
          </GlassCard>

          <div className="space-y-6">
            <GlassCard darkMode={darkMode} className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>AI Recommendation</p>
                  <h3 className="mt-3 text-2xl font-semibold">You need 2.8L today</h3>
                  <p className={`mt-3 text-sm leading-6 ${darkMode ? 'text-sky-100/80' : 'text-slate-600'}`}>Your plan is +12% above baseline because of elevated temperature, two scheduled workouts, and low morning intake consistency.</p>
                </div>
                <div className="rounded-2xl bg-cyan-300/15 p-3 text-cyan-200">
                  <BrainCircuit className="h-6 w-6" />
                </div>
              </div>
            </GlassCard>

            <div className="grid gap-4 md:grid-cols-3">
              {stats.map(({ label, value, icon: Icon, detail }) => (
                <GlassCard key={label} darkMode={darkMode} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={`text-xs uppercase tracking-[0.24em] ${darkMode ? 'text-sky-100/65' : 'text-sky-600/70'}`}>{label}</p>
                      <h4 className="mt-3 text-2xl font-semibold">{label === 'Hydration Score' ? `${hydrationScore}%` : value}</h4>
                      <p className={`mt-2 text-sm ${darkMode ? 'text-sky-100/70' : 'text-slate-600'}`}>{detail}</p>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3">
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <GlassCard darkMode={darkMode} className="p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Weekly Intake</p>
              <h3 className="mt-2 text-2xl font-semibold">Hydration trend</h3>
            </div>
            <div className={`rounded-2xl px-4 py-2 text-sm ${darkMode ? 'bg-white/10 text-sky-100' : 'bg-sky-50 text-sky-700'}`}>Goal: 2800ml/day</div>
          </div>
          {hasLogs ? <WaterGraph data={weeklyData} /> : <EmptyState />}
        </GlassCard>
      </div>

      <div className="space-y-6">
        <GlassCard darkMode={darkMode} className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Smart Insights</p>
              <h3 className="mt-2 text-2xl font-semibold">ML prediction engine</h3>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-cyan-300/20 to-blue-500/20 p-3 text-cyan-100">
              <Waves className="h-6 w-6" />
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <InsightRow darkMode={darkMode} icon={CloudSun} title="Weather-adjusted target" value="+350ml" description="High heat and low humidity increase your water loss this afternoon." />
            <InsightRow darkMode={darkMode} icon={TimerReset} title="Peak reminder window" value="3:30 PM" description="You tend to skip hydration after deep work sessions. We'll intervene earlier." />
            <InsightRow darkMode={darkMode} icon={Droplets} title="Suggestion" value="Drink now" description="Drink more, it's hot today and your hydration pace is 18% behind target." />
          </div>
        </GlassCard>

        <MascotCard />
        <BadgeStrip />
      </div>
    </div>
  )
}

function InsightsView({ darkMode, hydrationScore, intake, goal }: { darkMode: boolean; hydrationScore: number; intake: number; goal: number }) {
  const forecastCards = [
    {
      title: 'Tomorrow outlook',
      value: '3.0L target',
      description: 'Predicted because of warmer weather, higher commute load, and below-average sleep recovery.',
    },
    {
      title: 'Activity signal',
      value: 'Recovery priority',
      description: 'The model detected high exertion from your evening workout. Add electrolytes after 7 PM.',
    },
    {
      title: 'Hydration pace',
      value: `${goal - intake}ml remaining`,
      description: 'Two medium servings before dinner keeps you on track with minimal catch-up drinking.',
    },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <div className="space-y-6">
        <GlassCard darkMode={darkMode} className="p-6">
          <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Model Summary</p>
          <h2 className="mt-3 text-3xl font-semibold">Adaptive hydration insights</h2>
          <p className={`mt-3 max-w-3xl text-sm leading-7 ${darkMode ? 'text-sky-100/78' : 'text-slate-600'}`}>AUTO Hydrate ML combines recent intake velocity, outdoor temperature, heart-rate trend, and behavior loops to tune your plan in real time. Today's confidence score is 96.4%.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {forecastCards.map((card) => (
              <div key={card.title} className={`rounded-3xl border p-5 ${darkMode ? 'border-white/12 bg-white/6' : 'border-sky-100 bg-white/60'}`}>
                <p className={`text-xs uppercase tracking-[0.24em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>{card.title}</p>
                <h3 className="mt-3 text-xl font-semibold">{card.value}</h3>
                <p className={`mt-2 text-sm leading-6 ${darkMode ? 'text-sky-100/75' : 'text-slate-600'}`}>{card.description}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard darkMode={darkMode} className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Behavior stream</p>
              <h3 className="mt-2 text-2xl font-semibold">Why the AI made this call</h3>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 text-cyan-300">
              <BrainCircuit className="h-6 w-6" />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {[
              'Your first intake was 40 minutes later than usual, lowering baseline hydration readiness.',
              'The outside temperature spike from 27°C to 31°C increased projected need by 350ml.',
              'You historically respond best to shorter reminder intervals after 2 PM.',
              'Current hydration score is strong at 92%, but pace recovery is needed before dinner.',
            ].map((item) => (
              <div key={item} className={`rounded-2xl border p-4 text-sm leading-6 ${darkMode ? 'border-white/10 bg-white/6 text-sky-100/80' : 'border-sky-100 bg-white/60 text-slate-600'}`}>
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="space-y-6">
        <GlassCard darkMode={darkMode} className="p-6">
          <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Real-time suggestion</p>
          <h3 className="mt-3 text-2xl font-semibold">Drink more, it's hot today</h3>
          <p className={`mt-3 text-sm leading-6 ${darkMode ? 'text-sky-100/80' : 'text-slate-600'}`}>The system predicts mild dehydration risk in 53 minutes if your intake pace doesn't change. Add 500ml within the next 30 minutes to rebalance.</p>

          <div className="mt-6 rounded-[28px] border border-cyan-200/20 bg-gradient-to-br from-cyan-300/20 to-blue-500/20 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-cyan-100/70">Hydration confidence</p>
                <h4 className="mt-1 text-4xl font-semibold text-white">{hydrationScore}%</h4>
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-cyan-100">Model stable</div>
            </div>
          </div>
        </GlassCard>

        <GlassCard darkMode={darkMode} className="p-6">
          <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Optimization checklist</p>
          <div className="mt-5 space-y-3">
            {['Carry your 750ml bottle for commute blocks', 'Add minerals after your workout session', 'Schedule the next reminder 20 min earlier', 'Pair hydration with lunch and afternoon review'].map((task, index) => (
              <motion.div
                key={task}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className={`rounded-2xl border p-4 text-sm ${darkMode ? 'border-white/10 bg-white/6 text-sky-100/80' : 'border-sky-100 bg-white/60 text-slate-600'}`}
              >
                {task}
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

function ProfileView({
  darkMode,
  darkModeEnabled,
  onToggleDarkMode,
}: {
  darkMode: boolean
  darkModeEnabled: boolean
  onToggleDarkMode: () => void
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <GlassCard darkMode={darkMode} className="p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-300 to-blue-500 text-3xl shadow-[0_16px_50px_rgba(56,189,248,0.35)]">M</div>
          <div>
            <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Profile</p>
            <h2 className="mt-2 text-3xl font-semibold">Maya Rivers</h2>
            <p className={`mt-2 text-sm ${darkMode ? 'text-sky-100/75' : 'text-slate-600'}`}>Product designer • High-cognition workdays • Evening training sessions</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {profileFields.map((field) => (
            <div key={field.label} className={`rounded-3xl border p-5 ${darkMode ? 'border-white/10 bg-white/6' : 'border-sky-100 bg-white/60'}`}>
              <p className={`text-xs uppercase tracking-[0.24em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>{field.label}</p>
              <p className="mt-3 text-xl font-semibold">{field.value}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="space-y-6">
        <GlassCard darkMode={darkMode} className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Preferences</p>
              <h3 className="mt-2 text-2xl font-semibold">Editable settings</h3>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 text-cyan-300">
              <PencilLine className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {[
              ['Wake-up reminder', '07:30 AM'],
              ['Bottle size', '750ml'],
              ['Workout sync', 'Apple Health'],
              ['AI voice style', 'Calm coach'],
            ].map(([label, value]) => (
              <div key={label} className={`flex items-center justify-between rounded-2xl border px-4 py-4 ${darkMode ? 'border-white/10 bg-white/6' : 'border-sky-100 bg-white/60'}`}>
                <div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className={`mt-1 text-xs ${darkMode ? 'text-sky-100/70' : 'text-slate-500'}`}>Tap to update</p>
                </div>
                <span className={`rounded-xl px-3 py-2 text-sm ${darkMode ? 'bg-white/10 text-cyan-100' : 'bg-sky-50 text-sky-700'}`}>{value}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard darkMode={darkMode} className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className={`text-xs uppercase tracking-[0.28em] ${darkMode ? 'text-cyan-100/70' : 'text-sky-600/70'}`}>Theme</p>
              <h3 className="mt-2 text-2xl font-semibold">Appearance mode</h3>
            </div>
            <button
              onClick={onToggleDarkMode}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${darkMode ? 'border-white/10 bg-white/10 text-white' : 'border-sky-100 bg-white/70 text-slate-900'}`}
            >
              {darkModeEnabled ? <Moon className="h-4 w-4" /> : <SunMedium className="h-4 w-4" />}
              {darkModeEnabled ? 'Dark enabled' : 'Light enabled'}
            </button>
          </div>
          <p className={`mt-4 text-sm leading-6 ${darkMode ? 'text-sky-100/75' : 'text-slate-600'}`}>Switch between a luminous daylight dashboard and a high-contrast night cockpit. Preferences sync across future devices.</p>
        </GlassCard>
      </div>
    </div>
  )
}

function GlassCard({ darkMode, className, children }: { darkMode: boolean; className?: string; children: React.ReactNode }) {
  return (
    <section className={`rounded-[32px] border shadow-[0_20px_80px_rgba(15,23,42,0.12)] backdrop-blur-2xl ${darkMode ? 'border-white/12 bg-white/8' : 'border-white/70 bg-white/58'} ${className ?? ''}`}>
      {children}
    </section>
  )
}

function InsightRow({
  darkMode,
  icon: Icon,
  title,
  value,
  description,
}: {
  darkMode: boolean
  icon: typeof CloudSun
  title: string
  value: string
  description: string
}) {
  return (
    <div className={`rounded-3xl border p-4 ${darkMode ? 'border-white/10 bg-white/6' : 'border-sky-100 bg-white/60'}`}>
      <div className="flex items-start gap-4">
        <div className="rounded-2xl bg-white/10 p-3 text-cyan-300">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-medium">{title}</p>
            <span className={`rounded-full px-3 py-1 text-xs ${darkMode ? 'bg-cyan-300/15 text-cyan-100' : 'bg-sky-50 text-sky-700'}`}>{value}</span>
          </div>
          <p className={`mt-2 text-sm leading-6 ${darkMode ? 'text-sky-100/75' : 'text-slate-600'}`}>{description}</p>
        </div>
      </div>
    </div>
  )
}

export default App
