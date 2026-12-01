import Link from "next/link";

export function pageNumber(value?: string) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}
export const ADMIN_PAGE_SIZE = 25;

export default function Pagination({ page, total, href }: { page: number; total: number; href: (page: number) => string }) {
  const pages = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE));
  if (pages <= 1) return null;
  const control = "inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-surface-alt";
  return <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center justify-between gap-3">
    {page > 1 ? <Link href={href(page - 1)} className={control}>Previous</Link> : <span />}
    <p className="text-sm text-ink">Page {page} of {pages}</p>
    {page < pages ? <Link href={href(page + 1)} className={control}>Next</Link> : <span />}
  </nav>;
}
