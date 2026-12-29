"use client"

import Link from "next/link";
import { use } from "react";

export default function page({
  params,
  searchParams,
}: {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lang?: "en" | "es" | "fr" }>;
}) {
  const { articleId} = use(params);
  const { lang="en" } = use(searchParams);

  const links = [
    { name: "English", href: `/articles/${articleId}/?lang=en` },
    { name: "Spanish", href: `/articles/${articleId}/?lang=es` },
    { name: "French", href: `/articles/${articleId}/?lang=fr` },
  ];
  
  return (
    <div className="flex flex-col gap-4 items-center justify-center w-full h-[80vh]">
      <h1>Article ID - {articleId}</h1>
      <p>Read Article in Language {lang}</p>

      <div className="flex gap-4">
        {links.map((link) => {
          return <Link href={link.href}>{link.name}</Link>;
        })}
      </div>
    </div>
  );
}
