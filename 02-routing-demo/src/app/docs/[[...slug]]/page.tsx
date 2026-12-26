export default async function page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  if (slug?.length == 2) {
    return (
      <h1>
        {" "}
        View Docs for Feature {slug[0]} of Concept {slug[1]}{" "}
      </h1>
    );
  } else if (slug?.length == 1) {
    return <h1>View Docs for Feature {slug[0]}</h1>;
  }
  return <h1>Docs homepage</h1>;
}
