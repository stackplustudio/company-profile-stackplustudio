import LoadingImage from "@/components/ui/LoadingImage";

/**
 * Gambar memenuhi seluruh kartu (tanpa pita kosong). Bagian yang berlebih dipotong dari
 * sisi kiri/kanan atau bawah, sedangkan bagian ATAS selalu dipertahankan.
 * Induknya harus `relative` dan punya ukuran.
 */
export default function ProjectImage({ src, alt, sizes, priority }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return <LoadingImage src={src} alt={alt} sizes={sizes} priority={priority} fallbackSrc="/images/iPhone 16 Pro.png" fallbackAlt="StackPlus Studio website mockup" className="object-cover object-top" />;
}
