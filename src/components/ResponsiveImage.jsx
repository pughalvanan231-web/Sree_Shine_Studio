import { useState } from "react";

/**
 * ResponsiveImage
 * Provides consistent lazy-loading, focal-point positioning, and graceful dark fallback.
 */
export default function ResponsiveImage({
  src,
  alt,
  className = "",
  objectPosition = "center center",
  priority = false,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full bg-[#151515] flex items-center justify-center p-4 text-center ${className}`}
        role="img"
        aria-label={alt || "Sunshine Corporate visual"}
      >
        <span className="text-[11px] uppercase tracking-widest text-[#6B7280]">
          {alt || "Visual Asset"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
