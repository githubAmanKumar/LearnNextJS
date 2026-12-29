import { Metadata } from "next";

type Props = {
  params: Promise<{ productId: string }>;
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const id = (await params).productId;
  return {
    title: `Product ${id}`,
  };
};

export default async function page({ params }: Props) {
  const ProductID = (await params).productId;
  return <div className="flex gap-4 items-center justify-center w-full h-screen">Product {ProductID}</div>;
}
