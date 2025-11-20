'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export default function ParallaxImage({ src, alt, priority = false }: ParallaxImageProps) {
  const [scale, setScale] = useState(1);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;

      const rect = imageRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate if element is in viewport
      const isInViewport = rect.top < windowHeight && rect.bottom > 0;
      
      if (isInViewport) {
        // Calculate scroll progress (0 to 1)
        const scrollProgress = 1 - (rect.top / windowHeight);
        // Scale from 1.2 to 1 as user scrolls
        const newScale = 1.2 - (scrollProgress * 0.2);
        setScale(Math.max(1, Math.min(1.2, newScale)));
      }
    };

    // Only add scroll listener on mobile
    if (window.innerWidth < 1024) {
      window.addEventListener('scroll', handleScroll);
      handleScroll(); // Initial check
      
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div ref={imageRef} className="relative w-full h-full overflow-hidden">
      <div 
        className="relative w-full h-full transition-transform duration-300 ease-out"
        style={{ transform: `scale(${scale})` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          unoptimized
        />
      </div>
    </div>
  );
}
