import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = '',
  priority = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#242629] via-[#1D1F22] to-[#101112] text-[#C6A46A] p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-base tracking-[0.2em] uppercase text-[#C6A46A]/80">
          VELORA
        </span>
        <span className="mt-1 text-[11px] text-[#A9A29A] max-w-[200px] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
