"use client";

import Image from "next/image";
import { useState } from "react";

type ProductImageProps = {
  src: string;
  fallback?: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
};

export default function ProductImage({ src, fallback, alt, fill, className, sizes }: ProductImageProps) {
  const [failed, setFailed] = useState(false);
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
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}
