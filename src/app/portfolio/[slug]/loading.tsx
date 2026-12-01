import { PageLoadingSkeleton } from "@/components/ui/LoadingState";

export default function Loading() {
  return (
    <section className="min-h-screen bg-background py-12 md:py-16">
      <PageLoadingSkeleton title="Loading project details…" cards={2} columns={2} />
    </section>
  );
}
