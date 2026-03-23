export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
}

// All 28 images in extraction order
export const allProjects: Project[] = [
  // Page 5
  { id: "p5-1", title: "Textured Cushion Lounge", category: "Interior", image: "/LVBint_website_assets/projects/p5-textured-cushion-lounge.jpg" },
  { id: "p5-2", title: "Sculptural Wood Table", category: "Products", image: "/LVBint_website_assets/projects/p5-sculptural-wood-table.jpg" },
  { id: "p5-3", title: "Boucle Lounge & Fireplace", category: "Interior", image: "/LVBint_website_assets/projects/p5-boucle-lounge-fireplace.jpg" },
  { id: "p5-4", title: "Copper Rose Bathroom", category: "Interior", image: "/LVBint_website_assets/projects/p5-copper-rose-bathroom.jpg" },
  // Page 6
  { id: "p6-1", title: "Timber Ceiling Bedroom", category: "Interior", image: "/LVBint_website_assets/projects/p6-timber-ceiling-bedroom.jpg" },
  { id: "p6-2", title: "Upholstered Headboard Suite", category: "Styles", image: "/LVBint_website_assets/projects/p6-upholstered-headboard.jpg" },
  { id: "p6-3", title: "Custom Shelving Wall", category: "Interior", image: "/LVBint_website_assets/projects/p6-custom-shelving-wall.jpg" },
  { id: "p6-4", title: "Coastal Neutral Lounge", category: "Interior", image: "/LVBint_website_assets/projects/p6-coastal-neutral-lounge.jpg" },
  // Page 7
  { id: "p7-1", title: "Swivel Chair Reading Nook", category: "Interior", image: "/LVBint_website_assets/projects/p7-swivel-chair-reading.jpg" },
  { id: "p7-2", title: "Gold Bedding Suite", category: "Styles", image: "/LVBint_website_assets/projects/p7-gold-bedding-suite.jpg" },
  { id: "p7-3", title: "Fireplace Timber Lounge", category: "Interior", image: "/LVBint_website_assets/projects/p7-fireplace-timber-lounge.jpg" },
  { id: "p7-4", title: "Tufted Ottoman Living", category: "Interior", image: "/LVBint_website_assets/projects/p7-tufted-ottoman-living.jpg" },
  // Page 8
  { id: "p8-1", title: "Panelled Wall Bedroom", category: "Styles", image: "/LVBint_website_assets/projects/p8-panelled-wall-bedroom.jpg" },
  { id: "p8-2", title: "Navy Tile Bathroom", category: "Interior", image: "/LVBint_website_assets/projects/p8-navy-tile-bathroom.jpg" },
  { id: "p8-3", title: "White Modern Kitchen", category: "Interior", image: "/LVBint_website_assets/projects/p8-white-modern-kitchen.jpg" },
  { id: "p8-4", title: "Knit Throw Bedroom", category: "Styles", image: "/LVBint_website_assets/projects/p8-knit-throw-bedroom.jpg" },
  // Page 9
  { id: "p9-1", title: "Woven Pendant Dining", category: "Interior", image: "/LVBint_website_assets/projects/p9-woven-pendant-dining.jpg" },
  { id: "p9-2", title: "Hanging Plants Lounge", category: "Exterior", image: "/LVBint_website_assets/projects/p9-hanging-plants-lounge.jpg" },
  { id: "p9-3", title: "Leather Banquette Outdoor", category: "Exterior", image: "/LVBint_website_assets/projects/p9-leather-banquette-outdoor.jpg" },
  { id: "p9-4", title: "Tropical Print Bedroom", category: "Styles", image: "/LVBint_website_assets/projects/p9-tropical-print-bedroom.jpg" },
  // Page 10
  { id: "p10-1", title: "Curved Dining Collection", category: "Interior", image: "/LVBint_website_assets/projects/p10-curved-dining-woven.jpg" },
  { id: "p10-2", title: "Reading Chair & Throw", category: "Products", image: "/LVBint_website_assets/projects/p10-reading-chair-throw.jpg" },
  { id: "p10-3", title: "Grey Sofa Modern Living", category: "Interior", image: "/LVBint_website_assets/projects/p10-grey-sofa-modern.jpg" },
  { id: "p10-4", title: "Vaulted Ceiling Living", category: "Interior", image: "/LVBint_website_assets/projects/p10-vaulted-ceiling-living.jpg" },
  // Page 11
  { id: "p11-1", title: "Hexagon Powder Room", category: "Interior", image: "/LVBint_website_assets/projects/p11-hexagon-powder-room.jpg" },
  { id: "p11-2", title: "Stone Sculptural Table", category: "Products", image: "/LVBint_website_assets/projects/p11-stone-sculptural-table.jpg" },
  { id: "p11-3", title: "Grey Lounge & Throw", category: "Interior", image: "/LVBint_website_assets/projects/p11-grey-lounge-throw.jpg" },
  { id: "p11-4", title: "Gold Basin & Fixtures", category: "Interior", image: "/LVBint_website_assets/projects/p11-gold-basin-fixtures.jpg" },
];

// Hero slideshow with editorial headings
export const heroSlides = [
  { ...allProjects[2],  subtitle: "Residential Design", heading: "Timeless Elegance" },
  { ...allProjects[10], subtitle: "Bespoke Interiors",  heading: "Refined Living" },
  { ...allProjects[4],  subtitle: "Bedroom Retreats",   heading: "Quiet Luxury" },
  { ...allProjects[20], subtitle: "Dining & Entertaining", heading: "Artful Detail" },
  { ...allProjects[23], subtitle: "Living Spaces",      heading: "Modern Sophistication" },
  { ...allProjects[8],  subtitle: "Curated Rooms",      heading: "Grounded Warmth" },
  { ...allProjects[24], subtitle: "Art & Texture",      heading: "Natural Beauty" },
];

export const menuCategories = [
  "Projects",
  "Products",
  "Styles",
  "Interior",
  "Exterior",
] as const;
