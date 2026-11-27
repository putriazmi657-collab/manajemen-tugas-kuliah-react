import { useState } from "react";
import type { FormEvent } from "react";
import type { Task } from "../types/Task";

interface TaskFormProps {
  onAddTask: (task: Task) => void;
  initialTask?: Task | null;
  onUpdateTask?: (task: Task) => void;
}

export default function TaskForm({
  onAddTask,
  initialTask = null,
  onUpdateTask,
}: TaskFormProps) {
  const [title, setTitle] = useState(initialTask?.title ?? "");
  const [subject, setSubject] = useState(initialTask?.subject ?? "");
  const [deadline, setDeadline] = useState(initialTask?.deadline ?? "");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim().length < 3) {
      alert("Nama tugas minimal 3 karakter!");
      return;
    }

    if (!subject.trim() || !deadline) {
      alert("Mata kuliah dan deadline wajib diisi!");
      return;
    }

    if (initialTask && onUpdateTask) {
      onUpdateTask({
        ...initialTask,
        title: title.trim(),
        subject: subject.trim(),
        deadline,
      });
    } else {
      onAddTask({
        id: Date.now(),
        title: title.trim(),
        description: "",
        subject: subject.trim(),
        deadline,
        priority: "Sedang",
        completed: false,
      });
    }

    if (!initialTask) {
      setTitle("");
      setSubject("");
      setDeadline("");
    }
  };

  return (
    <section className="panel" id="tambah-tugas">
      <div className="section-heading">
        <div>
          <h2>{initialTask ? "Edit Tugas" : "Tambah Tugas Baru"}</h2>
          <p>
            {initialTask
              ? "Ubah informasi tugas kuliah kamu."
              : "Catat tugas kuliah kamu di sini."}
          </p>
        </div>
        <span className="heading-icon">＋</span>
      </div>

      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label>Nama Tugas</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Membuat laporan praktikum"
          />
        </div>

        <div className="form-group">
          <label>Mata Kuliah</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Masukkan nama mata kuliah"
          />
        </div>

        <div className="form-group">
          <label>Deadline</label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>

        <button type="submit" className="primary-button">
          {initialTask ? "Simpan Perubahan" : "+ Tambahkan Tugas"}
        </button>
      </form>
    </section>
  );
}
