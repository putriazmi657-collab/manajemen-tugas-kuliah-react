import { useAppContext } from "../context/AppContext";

function RemindersPage() {
  const { tasks } = useAppContext();

  const reminders = tasks
    .filter((task) => !task.completed)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function getReminderStatus(deadline: string) {
    const date = new Date(`${deadline}T00:00:00`);
    const difference = Math.ceil(
      (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return "Terlambat";
    if (difference === 0) return "Jatuh tempo hari ini";
    if (difference === 1) return "Besok";
    return `${difference} hari lagi`;
  }

  return (
    <div className="page-content">
      <div className="page-intro">
        <h2>Pengingat Tugas</h2>
        <p>Jangan sampai ada tenggat tugas yang terlewat.</p>
      </div>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h3>Tugas yang Perlu Diselesaikan</h3>
            <p>{reminders.length} tugas belum selesai</p>
          </div>
        </div>

        {reminders.length === 0 ? (
          <p className="empty-message">
            Hebat! Tidak ada tugas yang perlu diingatkan.
          </p>
        ) : (
          <div className="reminder-list">
            {reminders.map((task) => (
              <article className="reminder-item" key={task.id}>
                <div className="reminder-icon">!</div>
                <div className="reminder-info">
                  <strong>{task.title}</strong>
                  <p>{task.subject}</p>
                  <span>Tenggat: {task.deadline}</span>
                </div>
                <span className="reminder-status">
                  {getReminderStatus(task.deadline)}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default RemindersPage;

