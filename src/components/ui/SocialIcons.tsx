import { FaInstagram, FaLinkedin, FaTiktok } from "react-icons/fa6";

type IconProps = { size?: number; className?: string };

export function InstagramIcon({ size = 20, className }: IconProps) {
  return <FaInstagram size={size} aria-hidden="true" className={className} />;
}

export function LinkedInIcon({ size = 20, className }: IconProps) {
  return <FaLinkedin size={size} aria-hidden="true" className={className} />;
}

export function TikTokIcon({ size = 20, className }: IconProps) {
  return <FaTiktok size={size} aria-hidden="true" className={className} />;
}
