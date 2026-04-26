"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ImageGallery({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);
  const displayImages =
    images.length > 0 ? images : ["/images/placeholder-car.svg"];

  return (
    <div>
      {/* Main image */}
      <div className="relative h-[400px] md:h-[500px] bg-gray-100 rounded-2xl overflow-hidden group">
        <Image
          src={displayImages[current]}
          alt={`Vehicle image ${current + 1}`}
          fill
          className="object-cover"
          priority
        />
        {displayImages.length > 1 && (
          <>
            <button
              onClick={() =>
                setCurrent(
                  (current - 1 + displayImages.length) % displayImages.length
                )
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() =>
                setCurrent((current + 1) % displayImages.length)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
        <div className="absolute bottom-3 right-3 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
          {current + 1} / {displayImages.length}
        </div>
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
          {displayImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                i === current
                  ? "border-primary-600 shadow-lg"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${i + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
