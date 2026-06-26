import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const sizeMap = {
  sm: { width: 112, height: 28, className: "h-7 w-[112px]" },
  md: { width: 140, height: 36, className: "h-9 w-[140px]" },
  lg: { width: 168, height: 44, className: "h-11 w-[168px]" },
} as const;

type BrandLogoProps = {
  size?: keyof typeof sizeMap;
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  size = "sm",
  className,
  priority = false,
}: BrandLogoProps) {
  const { width, height, className: sizeClass } = sizeMap[size];

  return (
    <Image
      src={BRAND_ASSETS.logoLight}
      alt="ChadWallet"
      width={width}
      height={height}
      priority={priority}
      className={cn("object-contain object-left", sizeClass, className)}
    />
  );
}
