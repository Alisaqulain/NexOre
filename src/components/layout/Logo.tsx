import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";

interface LogoProps {
  /** Link target — omit for a non-clickable logo. */
  href?: string;
  /** Tailwind height class, e.g. h-8, h-10 */
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}

const sizeClasses = {
  sm: "h-7 md:h-8",
  md: "h-9 md:h-10",
  lg: "h-12 md:h-14",
};

export function Logo({ href = "/", size = "md", className, priority = false }: LogoProps) {
  const image = (
    <Image
      src={SITE_CONFIG.logo}
      alt={SITE_CONFIG.name}
      width={SITE_CONFIG.logoWidth}
      height={SITE_CONFIG.logoHeight}
      priority={priority}
      className={cn("w-auto object-contain", sizeClasses[size], className)}
    />
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex shrink-0 items-center" aria-label="NexOre Global Trading — Home">
        {image}
      </Link>
    );
  }

  return image;
}
