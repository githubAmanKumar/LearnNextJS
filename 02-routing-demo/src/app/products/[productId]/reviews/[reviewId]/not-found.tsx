"use client"
import { usePathname } from "next/navigation"

export default function NotFound() {
  const pathName = usePathname();
  const productId = pathName.split("/")[2];
  const reviewId = pathName.split("/")[4];
  return (
    <div>
      <h1>Reviews Not Found For</h1>
      <h2>ProductID: {productId}</h2>
      <h2>ReviewId: {reviewId}</h2>
       {pathName}
    </div>
  )
}
