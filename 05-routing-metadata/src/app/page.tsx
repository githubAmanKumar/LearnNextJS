import Link from "next/link";

export default function Home() {
  return (
    <div className="flex gap-4 flex-col items-center justify-center w-full h-screen">
      <h1>Welcome Home!</h1>
      <div className="flex gap-4 items-center justify-center">
        <Link href={"/counter"}>Counter</Link>
        <Link href={"/about"}>About</Link>
        <Link href={"/products"}>Products</Link>
      </div>
    </div>
  );
}
