import { StickyNote } from "lucide-react";

const EmptyNotes = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">

      <StickyNote
        size={60}
        className="mb-4 text-gray-300"
      />

      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
        No notes yet
      </h2>

      <p className="mt-2 text-gray-500">
        Create your first note above.
      </p>

    </div>
  );
};

export default EmptyNotes;