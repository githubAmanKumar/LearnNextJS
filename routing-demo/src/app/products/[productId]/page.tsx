export default async function page({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const ProductID = (await params).productId;
  return <div>Product {ProductID}</div>;
}
