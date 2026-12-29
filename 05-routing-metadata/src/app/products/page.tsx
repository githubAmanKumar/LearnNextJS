import Link from "next/link";
import React from "react";

export default async function page() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-screen">
      <h1>Product List</h1>
      <div className="flex gap-4 items-center justify-center">
      <Link href={"/products/1"}>Product 1</Link>
      <Link href={"/products/2"}>Product 2</Link>
      <Link href={"/products/3"} replace>Product 3</Link>
      <Link href={"/products/4"}>Product 4</Link>
      </div>
      <Link href={"/"}>Home</Link>
    </div>
  );
}
