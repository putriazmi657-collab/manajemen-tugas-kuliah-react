import Header from "./components/Header";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import SchedulePage from "./pages/SchedulePage";
import CalendarPage from "./pages/CalendarPage";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section id="dashboard" className="single-page-section">
          <DashboardPage />
        </section>

        <section id="daftar-tugas" className="single-page-section">
          <TasksPage />
        </section>

        <section id="jadwal-kuliah" className="single-page-section">
          <SchedulePage />
        </section>

        <section id="kalender" className="single-page-section">
          <CalendarPage />
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 StudySpace - Manajemen Tugas Kuliah</p>
        <p>Dibuat oleh Azmi Putri Kuswandi</p>
      </footer>
    </div>
  );
}

export default App;