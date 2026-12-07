"use client";

import { useState } from "react";

interface ProductGalleryProps {
  title: string;
  thumbnail: string;
  images: string[];
  discount: number;
}

export function ProductGallery({
  title,
  thumbnail,
  images,
  discount,
}: ProductGalleryProps) {
  const galleryImages =
    images.length > 0 ? images : thumbnail ? [thumbnail] : [];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = galleryImages[selectedIndex] ?? thumbnail;
  const hasDiscount = discount > 0;

  return (
    <div className="space-y-4">
      <div className="group relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:min-h-[460px]">
        {hasDiscount && (
          <span className="absolute top-5 left-5 z-20 rounded-full bg-primary px-3.5 py-1 text-xs font-bold text-primary-foreground shadow-sm">
            -{Math.round(discount)}% OFF
          </span>
        )}

        <img
          src={activeImage}
          alt={title}
          className="relative z-10 max-h-[360px] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {galleryImages.length > 1 && (
        <div className="flex flex-wrap items-center gap-3">
          {galleryImages.map((imgUrl, index) => {
            const isSelected = index === selectedIndex;

            return (
              <button
                key={`${imgUrl}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Ver imagem ${index + 1} de ${title}`}
                className={`flex h-20 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border bg-surface p-2 transition-all ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/25"
                    : "border-border opacity-75 hover:border-primary/40 hover:opacity-100"
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${title} - miniatura ${index + 1}`}
                  className="h-full w-full object-contain"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
