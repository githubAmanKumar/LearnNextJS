import { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
};

export default function page() {
  return (
    <div className="flex gap-4 items-center justify-center w-full h-[80vh]">
      About
    </div>
  )
}
