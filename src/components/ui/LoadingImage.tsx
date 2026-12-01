"use client";

import Image from "next/image";
import { useState } from "react";
import { CometOutline } from "@/components/ui/LoadingState";
import { cn } from "@/lib/utils";

export default function LoadingImage({
  src,
  alt,
  sizes,
  priority,
  className,
  fallbackSrc,
  fallbackAlt,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  fallbackSrc?: string;
  fallbackAlt?: string;
}) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const [usingFallback, setUsingFallback] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden bg-surface-alt">
      {status === "loading" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <CometOutline size={25} />
        </div>
      )}
      {status === "error" ? (
        <div className="absolute inset-0 flex items-center justify-center px-5 text-center text-sm text-ink/80">
          Image preview unavailable
        </div>
      ) : (
        <Image
          alt={usingFallback ? (fallbackAlt ?? alt) : alt}
          fill
          sizes={sizes}
          preload={priority}
          onLoad={() => setStatus("loaded")}
          onError={() => {
            if (fallbackSrc && !usingFallback) {
              setUsingFallback(true);
              setStatus("loading");
            } else {
              setStatus("error");
            }
          }}
          src={usingFallback && fallbackSrc ? fallbackSrc : src}
          className={cn("object-cover transition-opacity duration-300", status === "loaded" ? "opacity-100" : "opacity-0", className)}
        />
      )}
    </div>
  );
}
