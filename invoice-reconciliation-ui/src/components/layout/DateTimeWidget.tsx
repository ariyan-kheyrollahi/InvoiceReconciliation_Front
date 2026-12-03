import { useEffect, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import './DateTimeWidget.css'

const TIME_ZONE = 'Asia/Tehran'

const faDateFormatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const faMonthFormatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  timeZone: TIME_ZONE,
  month: 'long',
})

const enDateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const enMonthFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  month: 'long',
})

function getToday() {
  const now = new Date()
  const parts = enDateFormatter.formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''

  return {
    faDate: faDateFormatter.format(now),
    faMonth: faMonthFormatter.format(now),
    enDate: `${get('year')}/${get('month')}/${get('day')}`,
    enMonth: enMonthFormatter.format(now),
  }
}

function DateTimeWidget() {
  const [today, setToday] = useState(getToday)

  useEffect(() => {
    // هر دقیقه چک می‌کند؛ فقط وقتی تاریخ عوض شود صفحه به‌روز می‌شود
    const intervalId = window.setInterval(() => {
      const next = getToday()
      setToday((prev) => (prev.faDate === next.faDate ? prev : next))
    }, 60000)
    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <div className="datetime-widget">
      <span className="datetime-bar" aria-hidden="true" />
      <span className="datetime-label">
        <CalendarDays size={15} />
        تاریخ امروز
      </span>
      <strong className="datetime-fa">{today.faDate}</strong>
      <span className="datetime-month">{today.faMonth}</span>
      <strong className="datetime-en" dir="ltr">{today.enDate}</strong>
      <span className="datetime-month" dir="ltr">{today.enMonth}</span>
    </div>
  )
}

export default DateTimeWidget