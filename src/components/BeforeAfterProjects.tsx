import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  beforeAfterPairs,
  fireplaceTileAfter,
  fireplaceTileProgress,
  kitchenPassThroughAfter,
  kitchenWallRemovalAfter,
} from "@/lib/projectPhotos";

type BeforeAfterProjectsProps = {
  showGalleryLink?: boolean;
};

export default function BeforeAfterProjects({
  showGalleryLink = false,
}: BeforeAfterProjectsProps) {
  return (
    <section className="py-20 bg-[#0d0d0d] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-[#c9a458]" />
          <span className="text-[#c9a458] text-xs tracking-[0.4em] uppercase font-medium">
            Before &amp; After
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
            Recent remodel work from{" "}
            <span className="text-gold-gradient">Lane HBS</span>
          </h2>
          {showGalleryLink ? (
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-[#c9a458] text-xs font-bold tracking-widest uppercase"
            >
              Full gallery <ArrowRight size={12} />
            </Link>
          ) : null}
        </div>

        <div className="space-y-14">
          {beforeAfterPairs.map((pair) => (
            <article key={pair.title}>
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                {pair.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-3xl">
                {pair.summary}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[pair.before, pair.after].map((photo) => (
                  <figure
                    key={photo.src}
                    className="border border-white/10 overflow-hidden bg-[#111111]"
                  >
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="object-cover"
                        style={{ objectPosition: photo.position }}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <span className="absolute top-3 left-3 bg-[#c9a458] text-[#0d0d0d] text-[10px] font-bold tracking-widest uppercase px-2.5 py-1">
                        {photo.label}
                      </span>
                    </div>
                    <figcaption className="px-4 py-3 text-xs tracking-wide text-white/45">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}

          <article>
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Open-concept pass-through
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-3xl">
              After the kitchen wall came out, the cook space, living room, fireplace,
              and deck read as one connected floor.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[kitchenPassThroughAfter, kitchenWallRemovalAfter].map((photo) => (
                <figure
                  key={photo.src}
                  className="border border-white/10 overflow-hidden bg-[#111111]"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs tracking-wide text-white/45">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>

          <article>
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Fireplace tile remodel
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-3xl">
              The fireplace surround and hearth were retiled in a geometric white
              pattern, then finished with a white wood mantel and new flooring.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[fireplaceTileProgress, fireplaceTileAfter].map((photo) => (
                <figure
                  key={photo.src}
                  className="border border-white/10 overflow-hidden bg-[#111111]"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover"
                      style={{ objectPosition: photo.position }}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <span className="absolute top-3 left-3 bg-[#c9a458] text-[#0d0d0d] text-[10px] font-bold tracking-widest uppercase px-2.5 py-1">
                      {photo.src === fireplaceTileProgress.src ? "Progress" : "After"}
                    </span>
                  </div>
                  <figcaption className="px-4 py-3 text-xs tracking-wide text-white/45">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
