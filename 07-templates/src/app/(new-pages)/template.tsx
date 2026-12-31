"use client";

import "../globals.css";
import Link from "next/link";
import { useState } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [input, setInput] = useState("");
  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <input
          type="text"
          className="bg-blue-400 w-[20vw] m-4 rounded"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />
        <header className="w-full bg-amber-500 flex items-center justify-between p-4">
          <span>Logo</span>
          <div className="flex gap-4">
            {navLinks.map((link) => {
              return <Link href={link.href}>{link.name}</Link>;
            })}
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
