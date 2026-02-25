import { motion } from "framer-motion"
import { TodayHeroCard } from "./TodayCard"
import { UpcomingForecastCard } from "./UpcomingForecastCard"
import { DashboardSnapshot, PreviousMonth, PreviousMonthCreated } from "../utils/sample"
import { DAILY_TARGET } from "../utils/functions"
import { FlightLegsSection } from "./FlightLegsSection"

type MobileProps = {
  stats: DashboardSnapshot
  dayPercent: number
  todayGoalPercent: number
  aheadOfPace: boolean
  timeLeftLabel: string
  celebrateToday: boolean
  MONTH_TARGET: number
  previousMonths: PreviousMonth[] | null
  previousMonthsCreated: PreviousMonthCreated[] | null
}

export const MobileDashboard: React.FC<MobileProps> = ({
  stats,
  dayPercent,
  todayGoalPercent,
  aheadOfPace,
  timeLeftLabel,
  celebrateToday,
  MONTH_TARGET,
  previousMonths,
  previousMonthsCreated,
}) => {
  return (
    <div className="space-y-3">
      {/* Today */}
      <TodayHeroCard
        recentlyCompletedLegs={stats.recentlyCompletedLegs}
        scheduledLegs={stats.scheduledLegs}
        todayGoalPercent={todayGoalPercent}
        DAILY_TARGET={DAILY_TARGET}
        celebrate={celebrateToday}
      />

      {/* Booked (Created) Flight Legs section */}
      {previousMonthsCreated && previousMonthsCreated.length > 0 && (
        <FlightLegsSection
          title="Booked Flight Legs"
          subtitle="Shows data for the booked/created flight legs"
          barColor="#6366f1"
          barLabel="Booked"
          monthlyData={previousMonthsCreated.map((m) => ({
            month: m.month,
            monthNumber: m.monthNumber,
            legs: m.createdLegs,
            daysInMonth: m.daysInMonth,
            avgLegsPerDay: m.avgLegsPerDay,
          }))}
          mtdLegs={stats.mtdCreatedLegs}
          ytdLegs={stats.ytdCreatedLegs}
          daysElapsedMTD={stats.daysElapsedMTD}
          daysElapsed={stats.daysElapsed}
          monthTarget={MONTH_TARGET}
        />
      )}

      {/* Completed Flight Legs section */}
      {previousMonths && previousMonths.length > 0 && (
        <FlightLegsSection
          title="Completed Flight Legs"
          subtitle="Shows data for the completed flight legs"
          barColor="var(--gw-primary)"
          barLabel="Completed"
          monthlyData={previousMonths.map((m) => ({
            month: m.month,
            monthNumber: m.monthNumber,
            legs: m.completedLegs,
            daysInMonth: m.daysInMonth,
            avgLegsPerDay: m.avgLegsPerDay,
          }))}
          mtdLegs={stats.mtdLegs}
          ytdLegs={stats.ytdLegs}
          daysElapsedMTD={stats.daysElapsedMTD}
          daysElapsed={stats.daysElapsed}
          monthTarget={MONTH_TARGET}
        />
      )}

      {/* Countdown / pace */}
      <motion.div
        className="bg-white rounded-xl shadow-sm p-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-1">
          <p className="text-[11px] text-[var(--gw-primary-dark)]/70 uppercase tracking-wide">
            Time left
          </p>
          <span className="text-lg font-semibold tabular-nums text-[var(--gw-primary-dark)]">
            {timeLeftLabel}
          </span>
        </div>
        <div className="mt-2 space-y-2">
          <div>
            <div className="flex justify-between text-[10px] text-[var(--gw-primary-dark)]/70 mb-1">
              <span>Day elapsed</span>
              <span>{dayPercent.toFixed(0)}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[var(--gw-grey-100)] overflow-hidden">
              <div
                className="h-1.5 rounded-full bg-[var(--gw-grey-300)] transition-all"
                style={{ width: `${dayPercent}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[10px] text-[var(--gw-primary-dark)]/70 mb-1">
              <span>Goal progress</span>
              <span>{todayGoalPercent.toFixed(0)}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[var(--gw-grey-100)] overflow-hidden">
              <div
                className="h-1.5 rounded-full bg-[var(--gw-primary)] transition-all"
                style={{ width: `${Math.min(todayGoalPercent, 100)}%` }}
              />
            </div>
          </div>
        </div>
        <div className="mt-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
              aheadOfPace
                ? "bg-[var(--gw-primary-light)] text-[var(--gw-primary-dark)]"
                : "bg-[var(--gw-secondary)]/10 text-[var(--gw-secondary)]"
            }`}
          >
            {aheadOfPace ? "Ahead of pace" : "Behind pace"}
          </span>
        </div>
      </motion.div>

      {/* Upcoming + forecast */}
      <UpcomingForecastCard
        upcoming={stats.upcoming}
        dailyTarget={DAILY_TARGET}
      />
    </div>
  )
}
