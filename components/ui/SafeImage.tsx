"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type SafeImageProps = Omit<ImageProps, "onError"> & {
  fallbackLabel?: string;
  fallbackClassName?: string;
};

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  fallbackClassName,
  className,
  fill,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const label = (fallbackLabel ?? alt ?? "?").slice(0, 2).toUpperCase();
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-zinc-800 text-xs font-bold text-zinc-300",
          fill ? "absolute inset-0" : "rounded-full",
          fallbackClassName,
        )}
        aria-label={alt}
      >
        {label}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={cn(fill && "object-cover", className)}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
