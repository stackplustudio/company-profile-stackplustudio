export default function CountUp({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; duration?: number; decimals?: number }) {
  return <span>{to.toFixed(decimals)}{suffix}</span>;
}
