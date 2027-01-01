"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { ProjectScreenshot } from "@/content/projects";

export function ScreenshotGallery({
  screenshots,
  projectTitle,
}: {
  screenshots: ProjectScreenshot[];
  projectTitle: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, screenshots.length]);

  if (screenshots.length === 0) return null;

  const activeShot =
    lightboxIndex !== null ? screenshots[lightboxIndex] : null;

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {screenshots.map((shot, idx) => (
          <figure
            key={shot.src}
            className="group overflow-hidden rounded-xl border border-[#dbe4f0] bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Inspect ${shot.title} screenshot in full size`}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0a1d3a] text-left focus-ring"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#050f22]/80 px-2.5 py-1 text-xs font-medium text-white opacity-90 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5 text-[#2dd4bf]" />
                Zoom
              </span>
            </button>
            <figcaption className="p-4">
              <span className="block text-sm font-bold text-[#0a1d3a]">
                {shot.title}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-600">
                {shot.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeShot && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050f22]/92 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0a1d3a] p-4 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
              <div>
                <p className="text-sm sm:text-base font-bold text-white">
                  {activeShot.title}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Screen {lightboxIndex + 1} of {screenshots.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close screenshot viewer"
                className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20 focus-ring"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#050f22]">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
                {activeShot.caption}
              </p>
              {screenshots.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + screenshots.length) %
                          screenshots.length
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 focus-ring"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % screenshots.length)
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 focus-ring"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
