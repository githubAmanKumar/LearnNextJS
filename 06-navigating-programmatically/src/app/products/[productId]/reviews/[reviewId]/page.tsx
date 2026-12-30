"use client";

import { notFound, redirect } from "next/navigation";

export default async function page({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const { productId, reviewId } = await params;
  if (parseInt(reviewId) > 1000) {
    // notFound();
    redirect("/products");
  }
  return (
    <div className="flex gap-4 items-center justify-center w-full h-screen">
      Review of {productId} is {reviewId}
    </div>
  );
}
