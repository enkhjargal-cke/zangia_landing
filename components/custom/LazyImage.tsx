"use client";
import { useInView } from "@/lib/hook/IntersectionObserver";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { useState } from "react";
export default function LazyImage({
  src,
  alt,
  classNames,
  width,
  height,
  ...imgProps
}: {
  src: string;
  alt: string;
  classNames?: {
    parent?: string;
    image?: string;
  };
  width: number;
  height: number;
} & React.ImgHTMLAttributes<HTMLImageElement>) {
  const [isLoaded, setIsLoaded] = useState(false);
  const { ref, isInView } = useInView();
  return (
    <div ref={ref} className={cn(classNames?.parent)}>
      {isInView && (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className={cn(
            `w-full h-full ${
              isLoaded
                ? "opacity-100 blur-none transition-all duration-700 ease-out"
                : "opacity-0 blur-sm"
            }`,
            classNames?.image
          )}
          onLoad={() => setIsLoaded(true)}
          {...imgProps}
        />
      )}
    </div>
  );
}
