import type { BlogPost } from "./types";
import { SITE_CONFIG } from "@/constants/siteConfig";

const WA_GUARDS =
  "https://app.leg.wa.gov/wac/default.aspx?cite=51-51-0312";
const FPL_FINISH =
  "https://research.fs.usda.gov/download/treesearch/32438.pdf";

export const upgradeDeckRailingsWoodMetal: BlogPost = {
  slug: "upgrade-deck-railings-wood-metal",
  title: "How to Plan a Deck Railing Upgrade",
  metaTitle: "Deck Railing Upgrade: Wood or Wood-and-Metal",
  description:
    "How to plan a deck railing upgrade: check the existing posts and framing, compare all-wood railings with wood rails and metal balusters, choose a style that fits your view and privacy needs, plan stairs and safety details, and finish the new railing — for homes around Lake Tapps, Enumclaw, Maple Valley, and Covington.",
  excerpt:
    "A new railing can change how a deck looks and how much of the yard you see from it. Here is how to decide whether to keep the existing posts, compare railing styles, and plan the installation and finish.",
  datePublished: "2026-12-29",
  image: "/images/from-lane/lane-20-1512.jpg",
  imageAlt: "Weathered wood deck with a golden wood railing and black metal balusters overlooking a green yard",
  breadcrumbLabel: "Deck Railing Upgrades",
  ctaHeading: "Planning a deck railing upgrade?",
  intro: [
    "Deck railings frame the whole outdoor space. They affect how secure the deck feels, how much of the yard you can see, and how the deck looks from the street or from inside the house.",
    "This guide covers how to plan a deck railing upgrade, whether you are replacing a dated railing or choosing one for a new deck. It is general guidance for homes around Lake Tapps, Enumclaw, Maple Valley, and Covington.",
  ],
  sections: [
    {
      heading: "Start with the posts and the deck underneath",
      paragraphs: [
        "A new railing is only as sound as what it attaches to. Before choosing a style, look at the existing posts, the edge of the deck, and the framing below where it is visible.",
        "An open edge on an elevated deck is a fall hazard. While the old railing is removed, keep everyone away from that area until the new railing is secure.",
      ],
      bullets: [
        "Do the existing posts move or feel loose?",
        "Are the bases of the posts split, soft, or discolored where water sits?",
        "Is there rust, or are there loose or missing fasteners?",
        "Are the deck boards and the outer framing solid enough for new connections?",
      ],
      callout: {
        title: "The short version",
        body: "Check the posts and framing first. Choose a railing style based on views, privacy, and upkeep, plan the stairs along with the level runs, confirm local requirements, then install and finish the railing as one system.",
      },
    },
    {
      heading: "Decide how much of the old railing to keep",
      paragraphs: [
        "If the posts and rails are firm and you like the design, refinishing may be all the railing needs. If a section has failed, replacing that section can work when the new pieces match in size and style.",
        "Replacing the whole railing makes more sense when the style itself is what you want to change, or when the existing posts cannot support the new system.",
        "Reusing a post means confirming that post and its connection can carry the new railing. If there is doubt, new posts and connections are the safer plan. Our [repairs and carpentry service](/services/repairs-carpentry) covers deck repairs when the framing or boards need attention first.",
      ],
    },
    {
      heading: "Compare wood railings and wood-and-metal railings",
      paragraphs: [
        "An all-wood railing has a traditional look and can be stained or painted as one piece. The tradeoff is that every baluster has surfaces and edges that need finish and maintenance.",
        "A mixed railing pairs wood posts and rails with thin metal balusters. The narrow balusters interrupt the view less than wider wood ones, and a dark metal inset gives contrast against natural or stained wood.",
        "Other options include composite, all-metal, cable, and glass systems. Each has its own installation requirements. If you are comparing systems, ask how each one attaches to your existing deck and what upkeep the manufacturer expects.",
      ],
      image: {
        src: "/images/from-lane/lane-34-1511.jpg",
        alt: "Sunlit wood deck along a house with a golden wood railing and black metal balusters overlooking trees",
        caption: "Narrow balusters leave more of the view open than wide, solid railings.",
      },
    },
    {
      heading: "Balance views, privacy, and how you use the deck",
      paragraphs: [
        "Think about the deck from the seats you actually use. A railing that looks low when you stand can block the view when you are sitting.",
        "Also consider children and pets. The baluster spacing, the gap under the bottom rail, and any features that make climbing easy all matter for safety.",
        "If privacy is the goal on one side of the deck, that side can be treated differently from the side facing the yard. Keep the overall design consistent so the deck still reads as one space.",
      ],
      bullets: [
        "Which direction do you want to see, and which side would you rather screen?",
        "Will the railing need a gate or an opening to the stairs?",
        "How comfortable does the top rail feel to rest your hands on?",
        "Does your HOA have rules about railing materials or colors?",
      ],
    },
    {
      heading: "Check height, spacing, and permit requirements",
      paragraphs: [
        "Deck railings that prevent falls are called guards in building codes. Washington's residential code section on [guards and window fall protection](" +
          WA_GUARDS +
          ") addresses where guards are required, how high they must be, and how large the openings can be.",
        "Do not assume the existing railing sets the standard for its replacement. Ask your city or county building department which requirements apply and whether the project needs a permit before materials are ordered.",
      ],
      callout: {
        title: "Safety comes before style",
        body: "Confirm guard height, opening sizes, post attachments, and stair handrail requirements for your home before settling on a railing design. If the current railing is loose or unstable, limit access to that part of the deck until it is repaired.",
      },
    },
    {
      heading: "Plan the stairs and transitions",
      paragraphs: [
        "Stair railings follow a slope, while the railing around the deck is level. The corner where they meet needs a post and a transition that connects both runs.",
        "A stair guard keeps people from falling off the open side. A stair handrail is something a person can hold while going up or down. Depending on the design, those may be the same rail or separate pieces, so plan for both.",
        "Decide ahead of time whether the stairs will get the same railing as the deck. Matching materials usually gives the most consistent result.",
      ],
      image: {
        src: "/images/from-lane/lane-32-60.jpg",
        alt: "Outdoor deck stairs with gray treads and a sloped wood railing with black metal balusters",
        caption: "Stair railings need their own layout where the sloped run meets the landing.",
      },
    },
    {
      heading: "Choose where the posts sit",
      paragraphs: [
        "Railing posts can be mounted on top of the deck surface or attached to the outer edge of the deck framing. The right method depends on the condition of the framing and on the railing system.",
        "Mounting on top of the deck takes up a small amount of usable floor space along the edge. Mounting on the outside leaves that floor area open, but it changes how the railing looks from the yard.",
        "Whichever method is used, the posts need to connect to solid framing with hardware suited to outdoor use and to the type of wood.",
      ],
      image: {
        src: "/images/from-lane/lane-03-45.jpg",
        alt: "Elevated deck wrapping around a dark gray house, with wood railings and black metal balusters",
        caption: "Post placement affects both the usable deck floor and how the railing looks from the yard.",
      },
    },
    {
      heading: "Finish the railing for Pacific Northwest weather",
      paragraphs: [
        "Wood top rails are exposed to sun and rain. Joints between posts, rails, and balusters, and the bases of the posts, are places where water can collect.",
        "The USDA Forest Products Laboratory's guide [Paint, Stain, Varnish, or Preservative?](" +
          FPL_FINISH +
          ") explains how exterior finishes protect wood and why joints and edges deserve particular attention.",
        "Some parts are easier to finish before installation, while every face is reachable. Plan touch-ups for cut ends and for any spots marked during installation. If the railing mixes wood and metal, mask the metal or finish the wood separately so the two materials keep clean lines.",
        "A railing can match the deck floor or contrast with it. For help with the floor itself, see [deck stain vs. paint in western Washington](/blog/deck-stain-vs-paint-western-washington). If the house is also being repainted, coordinate the railing with our guide to [choosing exterior paint colors](/blog/choose-exterior-paint-colors-pacific-northwest).",
      ],
      image: {
        src: "/images/from-lane/lane-25-1450.jpg",
        alt: "Two-level deck with amber wood railings, black balusters, and matching stair railings beside a lawn",
        caption: "The deck railing and stair railing can share one finish so the whole structure looks consistent.",
      },
    },
    {
      heading: "A workable order for the upgrade",
      paragraphs: [
        "Putting the decisions in order helps avoid changing the layout after the old railing is removed.",
      ],
      bullets: [
        "Inspect the deck, posts, and framing and note any repairs.",
        "Choose the railing material, style, and finish.",
        "Check local requirements and any HOA rules.",
        "Repair the deck structure before attaching new posts.",
        "Install posts, level railing runs, and stair railings.",
        "Complete the finish and check every connection before regular use.",
      ],
    },
    {
      heading: "Getting a deck railing plan from Lane HBS",
      paragraphs: [
        `Lane Home & Business Services builds decks and installs railing upgrades, including wood rails with black metal balusters, through our [decks and fences service](/services/decks-fences). We also handle [repairs and carpentry](/services/repairs-carpentry) and [exterior painting](/services/exterior-painting) around Lake Tapps, Enumclaw, Maple Valley, Covington, and nearby.`,
        `If you are thinking about replacing or upgrading your deck railing, call or text ${SITE_CONFIG.phone} or [request a free estimate](/contact).`,
      ],
    },
  ],
  internalLinks: [
    {
      label: "Decks & Fences",
      href: "/services/decks-fences",
      note: "Deck building, railing upgrades, and staining.",
    },
    {
      label: "Repairs & Carpentry",
      href: "/services/repairs-carpentry",
      note: "Deck and railing repairs.",
    },
    {
      label: "Exterior Painting",
      href: "/services/exterior-painting",
      note: "Finishes for the house and exterior trim.",
    },
    {
      label: "Deck stain vs. paint",
      href: "/blog/deck-stain-vs-paint-western-washington",
    },
    {
      label: "Choose exterior paint colors",
      href: "/blog/choose-exterior-paint-colors-pacific-northwest",
    },
    { label: "Lake Tapps", href: "/service-areas/lake-tapps" },
    { label: "Enumclaw", href: "/service-areas/enumclaw" },
    { label: "Maple Valley", href: "/service-areas/maple-valley" },
    { label: "Covington", href: "/service-areas/covington" },
    {
      label: "Free estimate",
      href: "/contact",
      note: `Call or text ${SITE_CONFIG.phone}.`,
    },
  ],
  sources: [
    {
      label: "Washington State Legislature: WAC 51-51-0312, Guards and window fall protection",
      href: WA_GUARDS,
    },
    {
      label: "USDA Forest Products Laboratory: Paint, Stain, Varnish, or Preservative?",
      href: FPL_FINISH,
    },
  ],
};
