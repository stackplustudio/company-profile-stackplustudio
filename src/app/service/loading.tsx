import { PageLoadingSkeleton } from "@/components/ui/LoadingState";

export default function Loading() {
  return (
    <section className="min-h-screen bg-background py-16 sm:py-24">
      <PageLoadingSkeleton title="Loading service packages…" cards={3} columns={3} />
    </section>
  );
}
