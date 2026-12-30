import Image from "next/image";
import type { ProjectPhoto } from "@/lib/projectPhotos";

export default function ProjectPhotoGrid({
  photos,
  heading,
}: {
  photos: ProjectPhoto[];
  heading: string;
}) {
  if (photos.length === 0) return null;

  return (
    <section className="py-16 bg-[#0d0d0d] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-8">
          {heading}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="border border-white/10 overflow-hidden bg-[#0d0d0d]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  style={{ objectPosition: photo.position }}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs tracking-wide text-white/45">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
