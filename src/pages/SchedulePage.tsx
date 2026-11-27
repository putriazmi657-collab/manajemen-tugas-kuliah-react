const schedules = [
  {
    code: "20100470501024",
    subject: "Manajemen Basis Data",
    className: "A",
    sks: 3,
    semester: 5,
    day: "Senin",
    room: "R.4.09",
    time: "09:30–12:00",
    lecturer: "Wildan Budiawan Zulfikar",
  },
  {
    code: "20100470501026",
    subject: "Jaringan Komputer",
    className: "A",
    sks: 3,
    semester: 5,
    day: "Rabu",
    room: "R.4.11",
    time: "09:30–12:00",
    lecturer: "Cecep Nurul Alam",
  },
  {
    code: "20100470501030",
    subject: "Pengembangan Aplikasi Web",
    className: "A",
    sks: 3,
    semester: 5,
    day: "Kamis",
    room: "R.4.01",
    time: "15:30–18:00",
    lecturer: "Muhammad Deden Firdaus",
  },
  {
    code: "20100470501032",
    subject: "Interaksi Manusia dan Komputer",
    className: "A",
    sks: 3,
    semester: 5,
    day: "Rabu",
    room: "R.4.01",
    time: "07:00–09:30",
    lecturer: "Dr. Cepy Slamet",
  },
  {
    code: "20100470501034",
    subject: "Manajemen Proyek Perangkat Lunak",
    className: "A",
    sks: 3,
    semester: 5,
    day: "Senin",
    room: "R.4.01",
    time: "07:00–09:30",
    lecturer: "Agung Wahana",
  },
  {
    code: "20100470501028",
    subject: "Pengembangan Aplikasi Mobile",
    className: "A",
    sks: 3,
    semester: 5,
    day: "Kamis",
    room: "R.4.01",
    time: "09:30–12:00",
    lecturer: "H. Aldy Rialdy Atmadja",
  },
  {
    code: "20100470501033",
    subject: "Intelegensia Buatan",
    className: "A",
    sks: 3,
    semester: 5,
    day: "Selasa",
    room: "R.4.10",
    time: "15:30–18:00",
    lecturer: "Jumadi",
  },
  {
    code: "20100470503006",
    subject: "Kewirausahaan & Etika Bisnis",
    className: "A",
    sks: 2,
    semester: 7,
    day: "Selasa",
    room: "R.4.11",
    time: "10:20–12:00",
    lecturer: "Adam Faroqi",
  },
];

function SchedulePage() {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h2>Jadwal Kuliah</h2>
        <p>Daftar mata kuliah dan jadwal perkuliahan.</p>
      </div>

      <section className="content-card schedule-card">
        <div className="schedule-table-wrapper">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Kode</th>
                <th>Mata Kuliah</th>
                <th>Kelas</th>
                <th>SKS</th>
                <th>SMT</th>
                <th>Hari</th>
                <th>Ruang</th>
                <th>Waktu</th>
                <th>Dosen</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((schedule, index) => (
                <tr key={schedule.code}>
                  <td>{index + 1}</td>
                  <td>{schedule.code}</td>
                  <td>{schedule.subject}</td>
                  <td>{schedule.className}</td>
                  <td>{schedule.sks}</td>
                  <td>{schedule.semester}</td>
                  <td>{schedule.day}</td>
                  <td>{schedule.room}</td>
                  <td>{schedule.time}</td>
                  <td>{schedule.lecturer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default SchedulePage;
