"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

type ProductImageProps = {
  src: string;
  fallback?: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function ProductImage({ src, fallback, alt, fill, className, sizes, priority }: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const effectiveSrc = failed && fallback ? fallback : src;
  const isRemote = effectiveSrc.startsWith("http");

  if (isRemote) {
    return (
      <Image
        src={effectiveSrc}
        alt={alt}
        fill={fill}
        className={className}
        sizes={sizes}
        priority={priority}
        unoptimized={false}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <Image
      src={effectiveSrc}
      alt={alt}
      fill={fill}
      className={className}
      sizes={sizes}
      priority={priority}
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}
