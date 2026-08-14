import { Trash2 } from "lucide-react";

const NoteCard = ({ note, onDelete }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">

      <div className="mb-3 flex items-start justify-between gap-4">

        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {note.title}
        </h3>

        <button
          onClick={() => onDelete(note.id)}
          className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
        >
          <Trash2 size={18} />
        </button>

      </div>

      <p className="whitespace-pre-wrap text-gray-600 dark:text-gray-300">
        {note.content}
      </p>

      <p className="mt-4 text-xs text-gray-400">
        {note.date}
      </p>

    </div>
  );
};

export default NoteCard;