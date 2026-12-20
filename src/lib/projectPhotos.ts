export type ProjectPhoto = {
  src: string;
  alt: string;
  caption: string;
  label: string;
  position?: string;
};

export const kitchenRemodelBefore: ProjectPhoto = {
  src: "/images/from-lane/lane-38-kitchen-remodel-before.webp",
  alt: "Kitchen before remodel: cream flat-panel cabinets with oak trim, a fluorescent box light, and bare subfloor",
  caption:
    "Before: dated cream cabinets, oak trim, a fluorescent box light, and unfinished subfloor.",
  label: "Before",
};

export const kitchenRemodelAfter: ProjectPhoto = {
  src: "/images/from-lane/lane-39-kitchen-remodel-after.webp",
  alt: "Kitchen after remodel with white Shaker cabinets, matte black hardware, quartz countertops, new wood-look flooring, and an open pass-through to the living room",
  caption:
    "After: white Shaker cabinets, matte black hardware, quartz counters, new flooring, and an opened pass-through.",
  label: "Kitchen",
};

export const kitchenPassThroughAfter: ProjectPhoto = {
  src: "/images/from-lane/lane-40-kitchen-pass-through-after.webp",
  alt: "Open-concept kitchen after wall removal, looking toward the fireplace, quartz counters, white Shaker cabinets, new flooring, and the deck",
  caption:
    "Finished open-concept view from the remodeled kitchen into the living room, fireplace, and deck.",
  label: "Remodel",
};

export const kitchenWallRemovalAfter: ProjectPhoto = {
  src: "/images/from-lane/lane-41-kitchen-wall-removal-after.webp",
  alt: "Reverse view of the finished kitchen pass-through with white Shaker cabinets, quartz countertops, and new wood-look flooring",
  caption:
    "The opened kitchen pass-through from the living room, with new Shaker cabinets and quartz counters.",
  label: "Remodel",
};

export const livingRoomRemodelBefore: ProjectPhoto = {
  src: "/images/from-lane/lane-42-living-room-remodel-before.webp",
  alt: "Vaulted living room before remodel: plywood subfloor, yellow-beige walls, honey-oak stair railing, and a closed kitchen wall",
  caption:
    "Before: bare plywood subfloor, dated walls, honey-oak stair railing, and a closed kitchen wall.",
  label: "Before",
};

export const livingRoomRemodelAfter: ProjectPhoto = {
  src: "/images/from-lane/lane-43-living-room-remodel-after.webp",
  alt: "Vaulted living room after remodel with light-gray painted walls, white trim, new wood-look flooring, a white-and-black stair railing, and an opened kitchen pass-through",
  caption:
    "After: light-gray walls, white trim, new flooring, a modern stair railing, and the opened kitchen pass-through.",
  label: "Interior",
};

export const fireplaceTileProgress: ProjectPhoto = {
  src: "/images/from-lane/lane-44-fireplace-tile-progress.webp",
  alt: "Fireplace surround and hearth tile installation in progress, with white elongated hex tile set around a masked firebox",
  caption:
    "Fireplace tile in progress: white elongated hex tile going down on the surround and hearth.",
  label: "Tile",
  position: "50% 40%",
};

export const fireplaceTileAfter: ProjectPhoto = {
  src: "/images/from-lane/lane-45-fireplace-tile-after.webp",
  alt: "Finished fireplace with a geometric white-tile surround, white wood mantel, tiled hearth, and new wood-look flooring",
  caption:
    "Finished fireplace: geometric white tile, a white wood mantel, a tiled hearth, and new flooring.",
  label: "Tile",
};

export const remodelProjectPhotos: ProjectPhoto[] = [
  kitchenRemodelAfter,
  kitchenRemodelBefore,
  kitchenPassThroughAfter,
  kitchenWallRemovalAfter,
  livingRoomRemodelAfter,
  livingRoomRemodelBefore,
  fireplaceTileAfter,
  fireplaceTileProgress,
];

export const interiorPaintingProjectPhotos: ProjectPhoto[] = [
  livingRoomRemodelAfter,
  livingRoomRemodelBefore,
  fireplaceTileAfter,
  kitchenPassThroughAfter,
];

export const carpentryProjectPhotos: ProjectPhoto[] = [
  livingRoomRemodelAfter,
  livingRoomRemodelBefore,
  kitchenWallRemovalAfter,
  fireplaceTileAfter,
];

export const beforeAfterPairs = [
  {
    title: "Kitchen remodel",
    summary:
      "A closed kitchen with dated cabinets and unfinished floors opened into a brighter room with new Shaker cabinets, quartz counters, and wood-look flooring.",
    before: kitchenRemodelBefore,
    after: kitchenRemodelAfter,
  },
  {
    title: "Vaulted living room & stair railing",
    summary:
      "The living room went from plywood subfloor and honey-oak rails to painted walls, new flooring, a modern stair railing, and an open kitchen pass-through.",
    before: livingRoomRemodelBefore,
    after: livingRoomRemodelAfter,
  },
] as const;
