import {
  LogOut,
  Moon,
  Sun,
  StickyNote,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  const { darkMode, toggleTheme } = useTheme();

  return (
    <nav className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <div className="flex items-center gap-2">
          <StickyNote className="text-blue-600" />

          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            NoteSpace
          </h1>
        </div>

        <div className="flex items-center gap-4">

          <span className="hidden text-sm text-gray-600 sm:block dark:text-gray-300">
            Hi, {user?.name}
          </span>

          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {darkMode ? (
              <Sun className="text-yellow-400" />
            ) : (
              <Moon className="text-gray-700" />
            )}
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            <LogOut size={18} />

            <span className="hidden sm:block">
              Logout
            </span>
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;