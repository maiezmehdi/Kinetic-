import { PageTransition } from "@/components/page-transition";
import { SearchResults } from "@/components/search/search-results";
import { EditableQuery } from "@/components/search/editable-query";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "High-performance running shoes for wet weather").trim();

  return (
    <PageTransition>
      {/* Query echo header — editable, mirrors the search bar */}
      <div className="fixed left-0 right-0 top-0 z-40 bg-surface/80 px-container-padding py-4 backdrop-blur-md">
        <EditableQuery initial={query} />
      </div>

      <main className="mx-auto max-w-screen-md px-container-padding pb-32 pt-28">
        <SearchResults query={query} />
      </main>
    </PageTransition>
  );
}
