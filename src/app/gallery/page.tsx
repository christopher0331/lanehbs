import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BeforeAfterProjects from "@/components/BeforeAfterProjects";
import Gallery from "@/components/Gallery";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "Browse recent painting, deck, flooring, kitchen remodel, fireplace tile, and living-room before-and-after projects from Lane Home & Business Services LLC across Lake Tapps and nearby communities.",
  alternates: { canonical: absoluteUrl("/gallery") },
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        title="Project Gallery"
        subtitle="Real jobs. Real results. Browse the work we’re proud to put our name on."
        image="/images/from-lane/lane-39-kitchen-remodel-after.webp"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery" },
        ]}
      />
      <BeforeAfterProjects />
      <Gallery />
    </main>
  );
}
