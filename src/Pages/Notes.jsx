import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import Navbar from "../Components/Navbar";
import NoteCard from "../Components/NotesCard"; 
import EmptyNotes from "../Components/EmptyNotes";

import { useAuth } from "../context/AuthContext";

import {
  getNotes,
  saveNotes,
} from "../utils/storage";

const Notes = () => {
  const { user } = useAuth();

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Load notes when user is available
  useEffect(() => {
    if (!user?.email) {
      setNotes([]);
      return;
    }

    const savedNotes = getNotes(user.email);

    setNotes(Array.isArray(savedNotes) ? savedNotes : []);
  }, [user]);

  const handleAddNote = (event) => {
    event.preventDefault();

    if (!user?.email) {
      return;
    }

    if (!title.trim() || !content.trim()) {
      return;
    }

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      date: new Date().toLocaleDateString(),
    };

    setNotes((currentNotes) => {
      const updatedNotes = [newNote, ...currentNotes];

      saveNotes(user.email, updatedNotes);

      return updatedNotes;
    });

    setTitle("");
    setContent("");
  };

  const handleDeleteNote = (id) => {
    if (!user?.email) {
      return;
    }

    setNotes((currentNotes) => {
      const updatedNotes = currentNotes.filter(
        (note) => note.id !== id
      );

      saveNotes(user.email, updatedNotes);

      return updatedNotes;
    });
  };

  // Authentication still loading / user not available
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-500 dark:text-gray-400">
          Loading...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Notes
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Write down your ideas and important information.
          </p>
        </div>

        {/* Add Note Form */}
        <form
          onSubmit={handleAddNote}
          className="mb-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900"
        >
          <input
            type="text"
            placeholder="Note title..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="mb-4 w-full border-b border-gray-200 pb-3 text-xl font-semibold outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />

          <textarea
            placeholder="Write your note here..."
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={5}
            className="w-full resize-none rounded-lg border border-gray-200 p-3 outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Add Note
            </button>
          </div>
        </form>

        {/* Notes */}
        {notes.length === 0 ? (
          <EmptyNotes />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default Notes;