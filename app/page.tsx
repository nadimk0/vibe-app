"use client";

import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [list, setList] = useState<string[]>([]);

  return (
    <main className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-5xl font-bold mb-6">Vibe Todo 😈</h1>

      <div className="flex mb-6">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter your task"
          className="p-3 rounded-l-lg text-black outline-none"
        />
        <button
          onClick={() => {
            if (task === "") return;
            setList([...list, task]);
            setTask("");
          }}
          className="bg-green-400 text-black px-4 rounded-r-lg"
        >
          Add
        </button>
      </div>

      <ul className="w-full max-w-md">
        {list.map((item, i) => (
          <li
            key={i}
            className="bg-slate-800 p-3 mb-2 rounded-lg text-center"
          >
            {item}
          </li>
        ))}
      </ul>
    </main>
  );
}


