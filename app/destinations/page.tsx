import ExploreBrowser from "./explore-browser";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] ?? "" : params.q ?? "";
  const initialQuery = query.slice(0, 60);

  return (
    <>
      <ExploreBrowser initialQuery={initialQuery} />
    </>
  );
}
