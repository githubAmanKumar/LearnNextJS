"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex gap-4 items-center justify-center w-full h-[100vh]">
      Count {count}
      <button
        className="bg-amber-500 text-black px-4 py-2 rounded-2xl cursor-pointer"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
}
