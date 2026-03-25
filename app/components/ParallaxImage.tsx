import Image from 'next/image';
import type { SyntheticEvent } from 'react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  onError?: (event: SyntheticEvent<HTMLImageElement, Event>) => void;
}

export default function ParallaxImage({
  src,
  alt,
  priority = false,
  className = 'object-cover object-center',
  onError,
}: ParallaxImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      priority={priority}
      unoptimized
      onError={onError}
    />
  );
}
