import React from 'react'

export default function DarkModeToggle({ darkMode, setDarkMode }) {
  return (
    <button className="toggle-btn" onClick={() => setDarkMode((prev) => !prev)}>
      {darkMode ? "Toggle Light Mode" : "Toggle Dark Mode"}
    </button>
  );
}
