'use client';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-800">
      <span className="font-semibold">Sunjid</span>
      <button
        onClick={() => setDark(!dark)}
        className="px-3 py-1 border rounded"
      >
        {dark ? 'Light' : 'Dark'}
      </button>
    </nav>
  );
}