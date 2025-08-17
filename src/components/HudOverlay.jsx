import React from "react";

export default function HudOverlay() {
  return (
    <div className="absolute top-4 left-4 text-white space-y-2">
      <h1 className="text-2xl font-bold">Sai Naidu</h1>
      <p className="text-sm text-gray-300">DevOps Engineer 🚀</p>
      <div className="flex space-x-4 mt-2">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 bg-gray-800 rounded-lg hover:bg-gray-700 text-sm"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 bg-blue-600 rounded-lg hover:bg-blue-500 text-sm"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}
