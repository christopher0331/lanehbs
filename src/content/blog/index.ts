import type { BlogPost } from "./types";
import { planNewDeckSizeLocationMaterials } from "./plan-new-deck-size-location-materials";
import { upgradeDeckRailingsWoodMetal } from "./upgrade-deck-railings-wood-metal";
import { careTouchUpNewlyPaintedInterior } from "./care-touch-up-newly-painted-interior";
import { cosmeticBathroomRefreshWithoutRemodel } from "./cosmetic-bathroom-refresh-without-remodel";
import { fireplaceSurroundMantelRefresh } from "./fireplace-surround-mantel-refresh";
import { popcornTexturedCeilingRepairPainting } from "./popcorn-textured-ceiling-repair-painting";
import { exteriorEntryDoorRefinishOrReplace } from "./exterior-entry-door-refinish-or-replace";
import { refinishInteriorStairsAndRailings } from "./refinish-interior-stairs-and-railings";
import { repairPunchListBeforeListing } from "./repair-punch-list-before-listing";
import { refreshInteriorDoorsBaseboards } from "./refresh-interior-doors-baseboards";
import { chooseExteriorPaintColorsPacificNorthwest } from "./choose-exterior-paint-colors-pacific-northwest";
import { chooseInteriorPaintSheenByRoom } from "./choose-interior-paint-sheen-by-room";
import { bathroomMoistureAndPaint } from "./bathroom-moisture-and-paint";
import { drywallRepairBeforePaint } from "./drywall-repair-before-paint";
import { fenceRepairVsReplacement } from "./fence-repair-vs-replacement";
import { washBeforeExteriorPaint } from "./wash-before-exterior-paint";
import { planHomeRemodelSequence } from "./plan-home-remodel-sequence";
import { commercialPaintingMinimalDisruption } from "./commercial-painting-minimal-disruption";
import { fixTrimBeforeExteriorPaint } from "./fix-trim-before-exterior-paint";
import { cabinetPaintingVsReplacement } from "./cabinet-painting-vs-replacement";
import { deckStainVsPaintWesternWashington } from "./deck-stain-vs-paint-western-washington";
import { whenToPaintExteriorLakeTappsEnumclaw } from "./when-to-paint-exterior-lake-tapps-enumclaw";
import { prepareHomeForInteriorRepaint } from "./prepare-home-for-interior-repaint";

export type { BlogPost, BlogSection, BlogLink } from "./types";

/** Newest first. */
export const blogPosts: BlogPost[] = [
  planNewDeckSizeLocationMaterials,
  upgradeDeckRailingsWoodMetal,
  careTouchUpNewlyPaintedInterior,
  cosmeticBathroomRefreshWithoutRemodel,
  fireplaceSurroundMantelRefresh,
  popcornTexturedCeilingRepairPainting,
  exteriorEntryDoorRefinishOrReplace,
  refinishInteriorStairsAndRailings,
  repairPunchListBeforeListing,
  refreshInteriorDoorsBaseboards,
  chooseExteriorPaintColorsPacificNorthwest,
  fenceRepairVsReplacement,
  chooseInteriorPaintSheenByRoom,
  bathroomMoistureAndPaint,
  drywallRepairBeforePaint,
  washBeforeExteriorPaint,
  planHomeRemodelSequence,
  commercialPaintingMinimalDisruption,
  fixTrimBeforeExteriorPaint,
  cabinetPaintingVsReplacement,
  prepareHomeForInteriorRepaint,
  deckStainVsPaintWesternWashington,
  whenToPaintExteriorLakeTappsEnumclaw,
].sort((a, b) =>
  b.datePublished.localeCompare(a.datePublished),
);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

export function formatBlogDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
