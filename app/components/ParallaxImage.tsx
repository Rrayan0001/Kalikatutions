import Image from 'next/image';

interface ParallaxImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export default function ParallaxImage({ src, alt, priority = false }: ParallaxImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      priority={priority}
      unoptimized
    />
  );
}
