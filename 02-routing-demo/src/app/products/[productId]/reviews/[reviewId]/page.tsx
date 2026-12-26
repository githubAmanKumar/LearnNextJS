export default async function page({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const {productId, reviewId} = await params;
  return (
    <div>
      Review of {productId} is {reviewId}
    </div>
  );
}
