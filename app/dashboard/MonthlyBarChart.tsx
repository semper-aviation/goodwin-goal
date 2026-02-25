import { motion } from "framer-motion"

type MonthData = {
  month: string
  monthNumber: number
  legs: number
  daysInMonth: number
  avgLegsPerDay: number
}

type MonthlyBarChartProps = {
  data: MonthData[]
  barColor: string
  label: string
}

export const MonthlyBarChart: React.FC<MonthlyBarChartProps> = ({
  data,
  barColor,
  label,
}) => {
  if (data.length === 0) return null

  const maxLegs = Math.max(...data.map((m) => m.legs))

  return (
    <div>
      <div className="flex items-center gap-4 text-[10px] mb-3">
        <div className="flex items-center gap-1.5">
          <div
            className="w-2.5 h-2.5 rounded-sm"
            style={{ backgroundColor: barColor }}
          />
          <span className="text-[var(--gw-primary-dark)]/70">{label}</span>
        </div>
      </div>

      <div className="flex items-end gap-3 h-40">
        {data.map((month, index) => {
          const barHeight = maxLegs > 0 ? (month.legs / maxLegs) * 100 : 0

          return (
            <motion.div
              key={month.monthNumber}
              className="flex-1 flex flex-col items-center gap-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Bar with tooltip */}
              <div className="w-full flex items-end justify-center h-28 relative group">
                {/* Tooltip */}
                <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-[var(--gw-primary-dark)] text-white text-[10px] px-2.5 py-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                  <div className="font-medium">
                    {month.legs} legs ({month.avgLegsPerDay.toFixed(1)}/day)
                  </div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-[var(--gw-primary-dark)]" />
                </div>

                <motion.div
                  className="w-8 max-w-[28px] rounded-t-md"
                  style={{ backgroundColor: barColor }}
                  initial={{ height: 0 }}
                  animate={{ height: `${barHeight}%` }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                />
              </div>

              {/* Month label */}
              <span className="text-[10px] font-medium text-[var(--gw-primary-dark)]/70 truncate max-w-full">
                {month.month.slice(0, 3)}
              </span>

              {/* Total + avg */}
              <div className="flex items-center gap-1">
                <span
                  className="text-xs font-semibold"
                  style={{ color: barColor }}
                >
                  {month.legs}
                </span>
                <span
                  className="text-[10px]"
                  style={{ color: barColor, opacity: 0.7 }}
                >
                  (Avg: {month.avgLegsPerDay.toFixed(1)})
                </span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
