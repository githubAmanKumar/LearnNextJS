import Link from "next/link";
import Counter from "./counter";

export const metadata = {
  // title: "Counter",
  title: {
    absolute:"Counter",
  },
};

export default function page() {
  return (
    <div className="flex flex-col gap-4 items-center justify-center w-full h-screen">
    <Counter />
    <Link href={"/"}>Home</Link>
    </div>
  );
}
