import Image from "next/image";
import logoColor from "@/assets/brand/logo.png";
import logoWhite from "@/assets/brand/logo-white.png";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "color" for light backgrounds, "white" for dark backgrounds. */
  tone?: "color" | "white";
  className?: string;
  /** Load eagerly (use for the header logo). */
  priority?: boolean;
};

/**
 * The official RadioMXCare logo. Height is controlled via className
 * (width follows the artwork's aspect ratio).
 */
export function Logo({ tone = "color", className, priority = false }: LogoProps) {
  return (
    <Image
      src={tone === "white" ? logoWhite : logoColor}
      alt="RadioMXCare"
      priority={priority}
      sizes="(min-width: 1280px) 260px, 200px"
      className={cn("h-7 w-auto select-none min-[400px]:h-8 sm:h-9 xl:h-10", className)}
    />
  );
}
