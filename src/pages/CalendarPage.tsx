import { useState } from "react";
import { useAppContext } from "../context/AppContext";

function CalendarPage() {
  const { tasks } = useAppContext();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  function formatDate(day: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function changeMonth(direction: number) {
    setCurrentDate(new Date(year, month + direction, 1));
  }

  const selectedTasks = tasks.filter(
    (task) => task.deadline === selectedDate
  );

  return (
    <div className="page-content">
      <div className="page-intro">
        <h2>Kalender Akademik</h2>
        <p>Klik tanggal untuk melihat tugas kuliahmu.</p>
      </div>

      <section className="content-card calendar-card">
        <h3 className="calendar-month-title">{monthName}</h3>

        <div className="calendar-grid">
          {days.map((day) => (
            <div className="calendar-day-name" key={day}>
              {day}
            </div>
          ))}

          {Array.from({ length: firstDay }, (_, index) => (
            <div
              className="calendar-cell empty-cell"
              key={`empty-${index}`}
            />
          ))}

          {Array.from({ length: daysInMonth }, (_, index) => {
            const day = index + 1;
            const date = formatDate(day);
            const dayTasks = tasks.filter(
              (task) => task.deadline === date
            );

            const today = new Date();
            const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

            const isToday = date === todayString;
            const isSelected = date === selectedDate;

            return (
              <button
                type="button"
                className={`calendar-cell ${isToday ? "today-cell" : ""} ${isSelected ? "selected-cell" : ""}`}
                key={day}
                onClick={() => setSelectedDate(date)}
              >
                <span className="calendar-date">{day}</span>

                {dayTasks.length > 0 && (
                  <span className="calendar-task">
                    {dayTasks.length} tugas
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="calendar-navigation">
          <button type="button" onClick={() => changeMonth(-1)}>
            Sebelumnya
          </button>

          <button type="button" onClick={() => changeMonth(1)}>
            Berikutnya
          </button>
        </div>
      </section>

      <section className="content-card">
        <h3>
          Detail Tanggal:{" "}
          {new Date(`${selectedDate}T00:00:00`).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </h3>

        {selectedTasks.length === 0 ? (
          <p className="empty-message">
            Tidak ada tugas pada tanggal ini.
          </p>
        ) : (
          <div className="upcoming-list">
            {selectedTasks.map((task) => (
              <article className="upcoming-item" key={task.id}>
                <div>
                  <strong>{task.title}</strong>
                  <p>Mata Kuliah: {task.subject}</p>
                  <p>{task.description || "Tidak ada deskripsi tugas."}</p>
                  <span>
                    Status: {task.completed ? "Selesai" : "Belum Selesai"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default CalendarPage;
