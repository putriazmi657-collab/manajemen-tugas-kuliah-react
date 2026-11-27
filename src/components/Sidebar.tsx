import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">SS</span>
        <div>
          <h2>StudySpace</h2>
          <p>Student Planner</p>
        </div>
      </div>

      <p className="menu-label">MENU UTAMA</p>

      <nav className="sidebar-menu">
        <NavLink to="/" end>
          <span>D</span> Dashboard
        </NavLink>

        <NavLink to="/tugas">
          <span>T</span> Daftar Tugas
        </NavLink>

        <NavLink to="/kalender">
          <span>K</span> Kalender
        </NavLink>

        <NavLink to="/jadwal">
          <span>J</span> Jadwal Kuliah
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <p>Belajar lebih teratur,</p>
        <p>raih targetmu setiap hari!</p>
      </div>
    </aside>
  );
}

export default Sidebar;

