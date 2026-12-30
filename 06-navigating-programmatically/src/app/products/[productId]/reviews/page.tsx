import React from "react";

export default async function page({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  return (
    <div className="flex gap-4 items-center justify-center w-full h-screen">
      <h1>Reviews of product: {productId}</h1>
      <h2>Review 1</h2>
      <h2>Review 2</h2>
      <h2>Review 3</h2>
    </div>
  );
}
