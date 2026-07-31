import { useState } from 'react';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function pad(n) {
  return String(n).padStart(2, '0');
}

function toDateStr(y, m, d) {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

function parseDateStr(value) {
  const [y, m, d] = value.split('-').map(Number);
  return { y, m: m - 1, d };
}

export default function Calendar({ value, onChange }) {
  const today = new Date();
  const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());
  const { y, m } = parseDateStr(value);

  const [viewYear, setViewYear] = useState(y);
  const [viewMonth, setViewMonth] = useState(m);

  const firstDay = new Date(viewYear, viewMonth, 1);
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells = [];
  for (let i = 0; i < startOffset; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(new Date(viewYear, viewMonth, d));

  const changeMonth = delta => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString([], {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="calendar">
      <h3>Select Date</h3>
      <div className="calendar-header">
        <button
          type="button"
          className="calendar-nav"
          onClick={() => changeMonth(-1)}
          aria-label="Previous month"
        >
          ‹
        </button>
        <span className="calendar-title" data-year={viewYear} data-month={viewMonth}>
          {monthLabel}
        </span>
        <button
          type="button"
          className="calendar-nav"
          onClick={() => changeMonth(1)}
          aria-label="Next month"
        >
          ›
        </button>
      </div>
      <div className="calendar-grid">
        {WEEKDAYS.map(w => (
          <span key={w} className="calendar-weekday">{w}</span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={i} className="calendar-empty" />;
          const dateStr = toDateStr(d.getFullYear(), d.getMonth(), d.getDate());
          const isPast = dateStr < todayStr;
          const classes = ['calendar-day'];
          if (dateStr === value) classes.push('selected');
          if (dateStr === todayStr) classes.push('today');
          if (isPast) classes.push('past');
          return (
            <button
              key={i}
              type="button"
              className={classes.join(' ')}
              data-date={dateStr}
              onClick={() => onChange(dateStr)}
              disabled={isPast}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
