import { Metadata } from "next"
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
};

export default function page() {
  return (
    <div className="flex gap-4 items-center justify-center w-full h-screen">
      About
      <Link href={"/"}>Home</Link>
    </div>
  )
}
