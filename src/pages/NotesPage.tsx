import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import type { Note } from "../types/Note";

function NotesPage() {
  const { notes, setNotes } = useAppContext();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [showForm, setShowForm] = useState(false);

  function resetForm() {
    setTitle("");
    setContent("");
    setShowForm(false);
  }

  function addNote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Judul dan isi catatan wajib diisi!");
      return;
    }

    const newNote: Note = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toLocaleDateString("id-ID"),
    };

    setNotes((current) => [newNote, ...current]);
    resetForm();
  }

  function deleteNote(id: string) {
    if (window.confirm("Yakin ingin menghapus catatan ini?")) {
      setNotes((current) => current.filter((note) => note.id !== id));
    }
  }

  return (
    <div className="page-content">
      <div className="page-intro">
        <h2>Notes</h2>
        <p>Simpan materi, ide, dan catatan penting perkuliahanmu.</p>
      </div>

      
        <section className="content-card">
  {!showForm ? (
    <button
      type="button"
      className="create-note-button"
      onClick={() => setShowForm(true)}
    >
      + Buat Catatan Baru
    </button>
  ) : (
    <>
      <h3>Buat Catatan Baru</h3>

      <form className="note-form" onSubmit={addNote}>
        <input
          type="text"
          placeholder="Judul catatan"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <textarea
          placeholder="Tuliskan catatan belajarmu di sini..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={5}
          required
        />

        <div className="note-actions">
          <button type="submit">Simpan Catatan</button>
          <button
            type="button"
            className="cancel-button"
            onClick={resetForm}
          >
            Batal
          </button>
        </div>
      </form>
    </>
  )}
</section>
      <section className="notes-grid">
        {notes.length === 0 ? (
          <div className="content-card empty-message">
            Belum ada catatan. Yuk, buat catatan pertamamu!
          </div>
        ) : (
          notes.map((note) => (
            <article className="content-card note-card" key={note.id}>
              <div className="note-card-heading">
                <h3>{note.title}</h3>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteNote(note.id)}
                >
                  Hapus
                </button>
              </div>

              <p>{note.content}</p>
              <span>{note.createdAt}</span>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default NotesPage;
