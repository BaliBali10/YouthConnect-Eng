import React, { useState } from "react";
import { ImageOff } from "lucide-react";

/**
 * Wraps a normal image with two fallback levels:
 *
 * 1. If `src` fails to load (broken, blocked, or missing) and a
 *    `fallbackSrc` is provided, it tries to display that fallback image instead
 *    (e.g. an image related to UNESCO).
 * 2. If `fallbackSrc` also fails (or was not provided), it falls back to a
 *    visual placeholder with an icon, as before.
 */
export default function SafeImage({
  src,
  alt,
  className = "",
  iconSize = 28,
  fallbackSrc,
}) {
  const [etapa, setEtapa] = useState(() => {
    if (src) return "original";
    if (fallbackSrc) return "respaldo";
    return "placeholder";
  });

  const manejarError = () => {
    setEtapa((actual) => {
      if (actual === "original" && fallbackSrc) return "respaldo";
      return "placeholder";
    });
  };

  if (etapa === "placeholder") {
    return (
      <div
        className={`flex items-center justify-center bg-brand-light text-gray-400 ${className}`}
        role="img"
        aria-label={alt || "Image not available"}
      >
        <ImageOff size={iconSize} />
      </div>
    );
  }

  const urlActual = etapa === "original" ? src : fallbackSrc;

  return (
    <img
      key={urlActual}
      src={urlActual}
      alt={alt}
      className={className}
      loading="lazy"
      onError={manejarError}
    />
  );
}
