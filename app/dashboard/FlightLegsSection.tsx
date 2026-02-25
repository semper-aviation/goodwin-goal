"use client"

import { motion } from "framer-motion"
import { MonthlyBarChart } from "./MonthlyBarChart"
import { DAILY_TARGET, YEAR_TARGET } from "../utils/functions"

type MonthData = {
  month: string
  monthNumber: number
  legs: number
  daysInMonth: number
  avgLegsPerDay: number
}

type FlightLegsSectionProps = {
  title: string
  subtitle: string
  barColor: string
  barLabel: string
  monthlyData: MonthData[]
  mtdLegs: number
  ytdLegs: number
  daysElapsedMTD: number
  daysElapsed: number
  monthTarget: number
}

export const FlightLegsSection: React.FC<FlightLegsSectionProps> = ({
  title,
  subtitle,
  barColor,
  barLabel,
  monthlyData,
  mtdLegs,
  ytdLegs,
  daysElapsedMTD,
  daysElapsed,
  monthTarget,
}) => {
  const currentMonthName = new Date().toLocaleString("en-US", { month: "long" })
  const avgLegsMTD = daysElapsedMTD > 0 ? mtdLegs / daysElapsedMTD : 0
  const avgLegsYTD = daysElapsed > 0 ? ytdLegs / daysElapsed : 0
  const mtdPercent = Math.min((mtdLegs / monthTarget) * 100, 120)
  const annualPercent = Math.min((ytdLegs / YEAR_TARGET) * 100, 120)
  const onTrackMTD = avgLegsMTD >= DAILY_TARGET
  const onTrackYTD = avgLegsYTD >= DAILY_TARGET

  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm border border-[var(--gw-grey-200)] p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Section header */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[var(--gw-primary-dark)]">
          {title}
        </h3>
        <p className="text-xs text-[var(--gw-primary-dark)]/50 mt-0.5">
          {subtitle}
        </p>
      </div>

      {/* Bar chart */}
      {monthlyData.length > 0 && (
        <MonthlyBarChart
          data={monthlyData}
          barColor={barColor}
          label={barLabel}
        />
      )}

      {/* MTD + YTD averages side by side */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        {/* Month-to-date average */}
        <div className="bg-[var(--gw-grey-50)] rounded-lg p-3">
          <div className="mb-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-medium)]">
              {currentMonthName}-To-Date avg
            </p>
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-semibold text-[var(--text-strong)]">
              {avgLegsMTD.toFixed(1)}
            </span>
            <span className="text-[10px] text-[var(--text-light)]">
              legs / day
            </span>
          </div>
          <div className="mt-2">
            <div className="flex justify-between text-[9px] text-[var(--text-medium)] mb-1">
              <span>Legs this month</span>
              <span>
                {mtdLegs} / {monthTarget}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[var(--gw-grey-100)] overflow-hidden">
              <div
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: `${Math.min(mtdPercent, 100)}%`,
                  backgroundColor: barColor,
                }}
              />
            </div>
          </div>
        </div>

        {/* Year-to-date average */}
        <div className="bg-[var(--gw-grey-50)] rounded-lg p-3">
          <div className="mb-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-medium)]">
              Year-to-date avg
            </p>
          </div>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xl font-semibold text-[var(--text-strong)]">
              {avgLegsYTD.toFixed(2)}
            </span>
            <span className="text-[10px] text-[var(--text-light)]">
              legs / day
            </span>
          </div>
          <div className="mt-2">
            <div className="flex justify-between text-[9px] text-[var(--text-medium)] mb-1">
              <span>Legs this year</span>
              <span>
                {ytdLegs} / {YEAR_TARGET}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[var(--gw-grey-100)] overflow-hidden">
              <div
                className="h-1.5 rounded-full bg-[var(--gw-secondary)] transition-all"
                style={{ width: `${Math.min(annualPercent, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
