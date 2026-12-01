import { PageLoadingSkeleton } from "@/components/ui/LoadingState";

export default function Loading() {
  return (
    <section className="min-h-screen bg-surface-alt py-20">
      <PageLoadingSkeleton title="Loading projects…" cards={6} columns={3} />
    </section>
  );
}
