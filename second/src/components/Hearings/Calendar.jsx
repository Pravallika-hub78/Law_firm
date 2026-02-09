import React from "react";

export default function Calendar({ currentDate, hearings, onDateClick, onMonthChange }) {
  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayRaw = new Date(year, month, 1).getDay();
    const firstDay = firstDayRaw === 0 ? 6 : firstDayRaw - 1; // Monday start
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} />);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const count = hearings?.[key]?.length || 0;

      days.push(
        <div
          className="day"
          key={key}
          onClick={() => count > 0 && onDateClick(key)}
          style={{ cursor: count > 0 ? "pointer" : "default", opacity: count > 0 ? 1 : 0.6 }}
        >
          <strong>{d}</strong>
          {count > 0 && <small>{count} Hearing(s)</small>}
        </div>
      );
    }

    return days;
  };
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Segoe UI", system-ui, sans-serif;
        }

        body {
          background: #020617;
          color: #e5e7eb;
        }

        .calendar-wrapper {
  display: flex;
  justify-content: flex-start; /* align left */
  padding: 40px;
}


        .calendar-card {
  width: 100%;
  max-width: 600px; /* smaller card */
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 16px;
  padding: 20px;
}


        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .calendar-header h2 {
          font-size: 20px;
          font-weight: 600;
        }

        .calendar-header button {
          background: #1e293b;
          color: #fff;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          cursor: pointer;
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 12px;
        }

        .day {
          background: #020617;
          border: 1px solid #1e293b;
          border-radius: 10px;
          padding: 10px;
          min-height: 90px;
          cursor: pointer;
        }

        .day:hover {
          border-color: #2563eb;
        }

        .day strong {
          font-size: 14px;
        }

        .day small {
          display: block;
          margin-top: 6px;
          color: #94a3b8;
        }
      `}</style>

      <div className="calendar-card">
      <div className="calendar-header">
        <button onClick={() => onMonthChange(-1)}>◀</button>

        <h2>
          {currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <button onClick={() => onMonthChange(1)}>▶</button>
      </div>

      <div className="calendar-grid">{renderCalendar()}</div>
    </div>
    </>
  );
}
