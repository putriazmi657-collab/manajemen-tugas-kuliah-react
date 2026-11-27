function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h1>StudySpace</h1>
            <p>Manajemen Tugas Kuliah</p>
          </div>
        </div>

        <div className="student-info">
          <span>Azmi Putri Kuswandi</span>
          <small>1247050126</small>
        </div>
      </div>

      <nav className="navigation">
        <a href="#dashboard">Dashboard</a>
        <a href="#daftar-tugas">Daftar Tugas</a>
        <a href="#jadwal-kuliah">Jadwal Kuliah</a>
        <a href="#kalender">Kalender</a>
      </nav>
    </header>
  );
}

export default Header;
