import { PageLoadingSkeleton } from "@/components/ui/LoadingState";

export default function Loading() {
  return (
    <section className="py-8">
      <PageLoadingSkeleton title="Loading dashboard…" cards={3} columns={3} withHeader={false} className="px-0 sm:px-0 lg:px-0" />
    </section>
  );
}
