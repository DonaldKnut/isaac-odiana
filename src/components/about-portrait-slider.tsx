"use client";

import { ImageSlider } from "@/components/image-slider";
import { studioMedia } from "@/lib/media";

const portraits = [
  ...studioMedia.gallery,
  studioMedia.drums,
  studioMedia.jazzStage,
  studioMedia.mentorship,
].filter((url, index, list) => list.indexOf(url) === index);

export function AboutPortraitSlider() {
  return (
    <div className="relative min-h-[420px] overflow-hidden border border-line">
      <ImageSlider
        images={portraits}
        alt="Isaac Odiana — artist portrait"
        className="absolute inset-0 min-h-[420px]"
        sizes="(max-width: 768px) 100vw, 40vw"
        autoPlayMs={4800}
        objectFit="cover"
      />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-ink via-transparent to-transparent" />
      <p className="pointer-events-none absolute bottom-6 left-6 right-6 z-[2] font-display text-2xl text-parchment">
        Jazz · Afro · Gospel · Paris
      </p>
    </div>
  );
}
