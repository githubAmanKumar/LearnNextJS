"use client";

import { useRouter } from "next/navigation";
export default function page() {
  const router = useRouter();
  const handleClick = () => {
    console.log("Order is placed!");
    router.push("/");
  };
  return (
    <div className="flex flex-col w-full h-[80vh] items-center justify-center">
      <h1>Order Product</h1>
      <button onClick={handleClick} className="px-4 py-1 gap-4 bg-amber-500 rounded-xl">Place Order</button>
    </div>
  );
}
