import { useAppContext } from "../context/AppContext";

function DashboardPage() {
  const { tasks } = useAppContext();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="dashboard-page">
      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📚</span>
          <p>Total Tugas</p>
          <h2>{totalTasks}</h2>
        </div>

        <div className="stat-card">
          <span className="stat-icon">⏳</span>
          <p>Belum Selesai</p>
          <h2>{pendingTasks}</h2>
        </div>

        <div className="stat-card">
          <span className="stat-icon">✓</span>
          <p>Selesai</p>
          <h2>{completedTasks}</h2>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
