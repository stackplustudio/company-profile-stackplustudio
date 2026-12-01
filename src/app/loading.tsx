import { PageLoadingSkeleton } from "@/components/ui/LoadingState";

export default function Loading() {
  return (
    <section className="min-h-screen bg-background py-16">
      <PageLoadingSkeleton title="Loading StackPlus Studio…" cards={3} columns={3} />
    </section>
  );
}
