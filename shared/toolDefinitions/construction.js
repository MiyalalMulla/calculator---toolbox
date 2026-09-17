export const constructionTools = [
  {
    id: "paint",
    slug: "paint-calculator",
    name: "Paint Calculator",
    category: "construction",
    description: "Estimate how much paint you need to paint a room based on wall dimensions, doors, windows, and coats.",
    searchTerms: ["paint", "painting", "room paint", "wall coverage", "gallons of paint"],
    seoTitle: "Paint Calculator — Estimate Paint Needed | ToolBox",
    seoDescription: "Calculate how many gallons of paint are required for your room walls. Account for windows, doors, and multiple coats.",
    inputs: [
      { id: "length", label: "Room Length (ft)", type: "number", defaultValue: 12, min: 1 },
      { id: "width", label: "Room Width (ft)", type: "number", defaultValue: 12, min: 1 },
      { id: "height", label: "Wall Height (ft)", type: "number", defaultValue: 8, min: 1 },
      { id: "doors", label: "Number of Doors", type: "number", defaultValue: 1, min: 0 },
      { id: "windows", label: "Number of Windows", type: "number", defaultValue: 2, min: 0 },
      { id: "coats", label: "Number of Coats", type: "number", defaultValue: 2, min: 1 },
      { id: "coverage", label: "Coverage per Gallon (sq ft)", type: "number", defaultValue: 350, min: 100 }
    ],
    outputs: [
      { id: "totalArea", label: "Total Wall Area (sq ft)", type: "number" },
      { id: "paintArea", label: "Net Paintable Area (sq ft)", type: "number" },
      { id: "gallons", label: "Gallons of Paint Required", type: "number" }
    ],
    educationalContent: [
      { title: "Room Paint Estimation Logic", paragraphs: [
        "1. Calculate gross wall area: Area = 2 * (Length + Width) * Height",
        "2. Subtract door and window standard sizes (average door = 21 sq ft, average window = 15 sq ft).",
        "3. Multiply by the number of coats.",
        "4. Divide net paintable area by coverage per gallon (standard is ~350 sq ft/gallon)."
      ]}
    ],
    faqs: [
      { question: "Should I buy extra paint?", answer: "Yes, we recommend adding a 10% waste buffer to account for textured walls, rollers soaking up paint, or future touch-ups." }
    ]
  },
  {
    id: "tile",
    slug: "tile-calculator",
    name: "Tile Calculator",
    category: "construction",
    description: "Calculate how many tiles and grout bags you need for a floor or wall project.",
    searchTerms: ["tile", "tiling", "floor tile", "bathroom wall", "grout"],
    seoTitle: "Tile Calculator — Calculate Floor & Wall Tiles | ToolBox",
    seoDescription: "Calculate the exact number of tiles needed for a floor or wall area. Estimate grout volumes and account for waste.",
    inputs: [
      { id: "areaLength", label: "Area Length (ft)", type: "number", defaultValue: 10, min: 1 },
      { id: "areaWidth", label: "Area Width (ft)", type: "number", defaultValue: 10, min: 1 },
      { id: "tileLength", label: "Tile Length (inches)", type: "number", defaultValue: 12, min: 1 },
      { id: "tileWidth", label: "Tile Width (inches)", type: "number", defaultValue: 12, min: 1 },
      { id: "waste", label: "Waste Factor (%)", type: "number", defaultValue: 10, min: 0, max: 50, suffix: "%" }
    ],
    outputs: [
      { id: "totalArea", label: "Floor Area (sq ft)", type: "number" },
      { id: "tileArea", label: "Single Tile Area (sq ft)", type: "number" },
      { id: "tilesNeeded", label: "Tiles Required (with waste)", type: "number" }
    ],
    educationalContent: [{ title: "Tiling Calculations", paragraphs: ["Convert tile dimensions to square feet: (Tile Length * Tile Width) / 144. Divide total room area by single tile area and apply the waste percentage coefficient."] }],
    faqs: [{ question: "Why do I need a waste buffer?", answer: "Cutting tiles to fit corners, edges, or columns creates unusable scrap. A standard waste buffer is 10% for straight layouts and 15% for diagonal tile patterns." }]
  },
  {
    id: "flooring",
    slug: "flooring-calculator",
    name: "Flooring Calculator",
    category: "construction",
    description: "Calculate flooring materials (wood, laminate, vinyl) needed for a room area.",
    searchTerms: ["flooring", "wood floor", "laminate", "vinyl planks", "floor cost"],
    seoTitle: "Flooring Calculator — Laminate, Wood & Vinyl Planks | ToolBox",
    seoDescription: "Estimate flooring materials required. Input area size and get total boxes or planks needed with wastage factors.",
    inputs: [
      { id: "length", label: "Room Length (ft)", type: "number", defaultValue: 12, min: 1 },
      { id: "width", label: "Room Width (ft)", type: "number", defaultValue: 12, min: 1 },
      { id: "boxSize", label: "Flooring Box Coverage (sq ft)", type: "number", defaultValue: 20, min: 1 },
      { id: "waste", label: "Wastage Buffer (%)", type: "number", defaultValue: 10, min: 0, suffix: "%" }
    ],
    outputs: [
      { id: "netArea", label: "Total Flooring Area (sq ft)", type: "number" },
      { id: "boxesNeeded", label: "Total Boxes Required", type: "number" }
    ],
    educationalContent: [{ title: "Flooring Materials Calculator", paragraphs: ["Calculate the total area in square feet, apply the wastage coefficient, and divide by the coverage size of a single commercial flooring box."] }],
    faqs: []
  },
  {
    id: "concrete",
    slug: "concrete-calculator",
    name: "Concrete Calculator",
    category: "construction",
    description: "Estimate how much concrete in cubic yards, cubic feet, or pre-mix bags is needed for slabs, walls, or footings.",
    searchTerms: ["concrete", "cement", "slab volume", "concrete bags", "cubic yards", "driveway"],
    seoTitle: "Concrete Calculator — Estimate Bags & Cubic Yards | ToolBox",
    seoDescription: "Calculate the volume of concrete needed for slabs, steps, or footers in cubic yards or standard pre-mix bags.",
    inputs: [
      { id: "length", label: "Slab Length (ft)", type: "number", defaultValue: 10, min: 0.1 },
      { id: "width", label: "Slab Width (ft)", type: "number", defaultValue: 10, min: 0.1 },
      { id: "thickness", label: "Thickness (inches)", type: "number", defaultValue: 4, min: 0.5 },
      { id: "bagSize", label: "Pre-mix Bag Size", type: "select", defaultValue: "80", options: [
        { label: "80 lb bags (0.6 cu ft)", value: "80" },
        { label: "60 lb bags (0.45 cu ft)", value: "60" }
      ]}
    ],
    outputs: [
      { id: "volumeCuFt", label: "Volume (cubic feet)", type: "number" },
      { id: "volumeCuYd", label: "Volume (cubic yards)", type: "number" },
      { id: "bags", label: "Bags of Concrete Needed", type: "number" }
    ],
    educationalContent: [{ title: "Concrete Volume Math", paragraphs: ["Concrete volume is calculated as: Volume = Length * Width * (Thickness / 12) in cubic feet. To convert to cubic yards, divide by 27 (1 cubic yard = 27 cubic feet)."] }],
    faqs: []
  },
  {
    id: "roofing",
    slug: "roofing-calculator",
    name: "Roofing Calculator",
    category: "construction",
    description: "Estimate roof shingles, underlayment rolls, and materials needed based on roof area and pitch.",
    searchTerms: ["roofing", "shingles", "roof pitch", "roof squares", "roof area"],
    seoTitle: "Roofing Calculator — Estimate Roof Shingles | ToolBox",
    seoDescription: "Estimate how many shingles (squares) and underlayment rolls are required for your roof project based on pitch and dimensions.",
    inputs: [
      { id: "roofArea", label: "Ground Base Area (sq ft)", type: "number", defaultValue: 2000, min: 100 },
      { id: "pitch", label: "Roof Pitch (Rise / 12)", type: "select", defaultValue: "4", options: [
        { label: "Flat or Low Pitch (0 to 3/12)", value: "1.05" },
        { label: "Medium Pitch (4/12)", value: "1.054" },
        { label: "Medium-High Pitch (6/12)", value: "1.12" },
        { label: "Steep Pitch (8/12)", value: "1.20" },
        { label: "Very Steep Pitch (12/12)", value: "1.41" }
      ]},
      { id: "waste", label: "Wastage Buffer (%)", type: "number", defaultValue: 15, min: 0, suffix: "%" }
    ],
    outputs: [
      { id: "actualArea", label: "Estimated Roof Pitch Area (sq ft)", type: "number" },
      { id: "squares", label: "Roofing Squares (1 Square = 100 sq ft)", type: "number" },
      { id: "bundles", label: "Bundles of Shingles (3 bundles per square)", type: "number" }
    ],
    educationalContent: [{ title: "Roofing Estimations", paragraphs: ["Ground area is projected into pitched roof area using a pitch multiplier. Standard asphalt shingles are sold by 'squares' (1 square = 100 sq ft) or 'bundles' (approx. 3 bundles make 1 square)."] }],
    faqs: []
  },
  {
    id: "square-footage",
    slug: "square-footage-calculator",
    name: "Square Footage Calculator",
    category: "construction",
    description: "Calculate the total square footage of simple or multi-room layouts.",
    searchTerms: ["square footage", "sq ft", "room size", "square feet", "area size"],
    seoTitle: "Square Footage Calculator — Calculate Sq Ft Online | ToolBox",
    seoDescription: "Determine square footage of floors, gardens, or construction projects. Supports multiple rooms and irregular layout sections.",
    inputs: [
      { id: "rooms", label: "Number of Sections", type: "number", defaultValue: 1, min: 1 },
      { id: "length", label: "Section 1 Length (ft)", type: "number", defaultValue: 12, min: 1 },
      { id: "width", label: "Section 1 Width (ft)", type: "number", defaultValue: 10, min: 1 }
    ],
    outputs: [
      { id: "sqFt", label: "Total Square Footage", type: "number" }
    ],
    educationalContent: [{ title: "How to Find Square Footage", paragraphs: ["For rectangular rooms, multiply length by width. For multiple rooms, sum the square footage of each section to find the grand total."] }],
    faqs: []
  },
  {
    id: "area",
    slug: "area-calculator",
    name: "Area Calculator",
    category: "construction",
    description: "Find the area of standard geometric shapes like rectangles, circles, triangles, and polygons.",
    searchTerms: ["area", "surface area", "circle area", "triangle area", "geometry"],
    seoTitle: "Area Calculator — Area of Shapes Online | ToolBox",
    seoDescription: "Calculate areas of circles, triangles, rectangles, ellipses, and trapezoids. Fast geometric formulas and units support.",
    inputs: [
      { id: "shape", label: "Shape", type: "select", defaultValue: "rectangle", options: [
        { label: "Rectangle / Square", value: "rectangle" },
        { label: "Circle", value: "circle" },
        { label: "Triangle", value: "triangle" }
      ]},
      { id: "val1", label: "Base / Length / Radius", type: "number", defaultValue: 10, min: 0.1 },
      { id: "val2", label: "Width / Height", type: "number", defaultValue: 5, min: 0 }
    ],
    outputs: [
      { id: "area", label: "Calculated Area", type: "number" }
    ],
    educationalContent: [{ title: "Area Formulas", paragraphs: ["Rectangle: Length * Width", "Circle: π * Radius²", "Triangle: 0.5 * Base * Height"] }],
    faqs: []
  },
  {
    id: "wallpaper",
    slug: "wallpaper-calculator",
    name: "Wallpaper Calculator",
    category: "construction",
    description: "Calculate rolls of wallpaper needed for a room based on wall dimensions and roll widths.",
    searchTerms: ["wallpaper", "wall roll", "shingle roll", "decorate wall"],
    seoTitle: "Wallpaper Calculator — Wall Decals & Rolls | ToolBox",
    seoDescription: "Estimate rolls of wallpaper required. Input wall width, wall height, and roll size sizes to calculate net count.",
    inputs: [
      { id: "wallWidth", label: "Total Wall Width (ft)", type: "number", defaultValue: 24, min: 1 },
      { id: "wallHeight", label: "Wall Height (ft)", type: "number", defaultValue: 8, min: 1 },
      { id: "rollCoverage", label: "Roll Coverage (sq ft)", type: "number", defaultValue: 56, min: 10 },
      { id: "waste", label: "Waste Factor (%)", type: "number", defaultValue: 15, min: 0, suffix: "%" }
    ],
    outputs: [
      { id: "wallArea", label: "Total Wall Area (sq ft)", type: "number" },
      { id: "rollsNeeded", label: "Wallpaper Rolls Required", type: "number" }
    ],
    educationalContent: [{ title: "Wallpaper Calculations", paragraphs: ["Multiply total wall width by height to get total wall area. Apply the waste margin (standard pattern matching requires 15%) and divide by single roll area."] }],
    faqs: []
  },
  {
    id: "gravel",
    slug: "gravel-calculator",
    name: "Gravel Calculator",
    category: "construction",
    description: "Calculate volume and weight of gravel or stone aggregate needed for pathways and driveways.",
    searchTerms: ["gravel", "stone", "aggregate", "rock", "driveway gravel", "tons of gravel"],
    seoTitle: "Gravel Calculator — Estimate Gravel & Aggregate | ToolBox",
    seoDescription: "Find out how much gravel, stone, or crushed rock you need. Computes total volume in cubic yards and weight in tons.",
    inputs: [
      { id: "length", label: "Path Length (ft)", type: "number", defaultValue: 20, min: 0.1 },
      { id: "width", label: "Path Width (ft)", type: "number", defaultValue: 3, min: 0.1 },
      { id: "depth", label: "Gravel Depth (inches)", type: "number", defaultValue: 2, min: 0.5 }
    ],
    outputs: [
      { id: "volumeYds", label: "Volume (cubic yards)", type: "number" },
      { id: "tons", label: "Estimated Weight (Tons)", type: "number" }
    ],
    educationalContent: [{ title: "Gravel Estimates", paragraphs: ["Volume is calculated in cubic yards. The weight of gravel varies based on rock type, but is assumed here to average 1.4 tons per cubic yard (approx 2,800 lbs/cubic yard)."] }],
    faqs: []
  },
  {
    id: "mulch",
    slug: "mulch-calculator",
    name: "Mulch Calculator",
    category: "construction",
    description: "Calculate bags or bulk cubic yards of mulch needed for landscaping and garden beds.",
    searchTerms: ["mulch", "gardening", "soil cover", "mulch bags", "cubic yards mulch"],
    seoTitle: "Mulch Calculator — Landscaping Garden Mulch | ToolBox",
    seoDescription: "Calculate bulk cubic yards or standard retail bags of mulch needed to cover garden beds and landscape zones.",
    inputs: [
      { id: "length", label: "Bed Length (ft)", type: "number", defaultValue: 15, min: 0.1 },
      { id: "width", label: "Bed Width (ft)", type: "number", defaultValue: 10, min: 0.1 },
      { id: "depth", label: "Mulch Depth (inches)", type: "number", defaultValue: 3, min: 0.5 },
      { id: "bagSize", label: "Bag Size (cu ft)", type: "select", defaultValue: "2", options: [
        { label: "2 cubic feet bag", value: "2" },
        { label: "3 cubic feet bag", value: "3" }
      ]}
    ],
    outputs: [
      { id: "volumeYds", label: "Volume (cubic yards)", type: "number" },
      { id: "bags", label: "Bags of Mulch Required", type: "number" }
    ],
    educationalContent: [{ title: "Mulch Math", paragraphs: ["Calculates bed area in sq ft, multiplies by depth in feet to get cubic feet volume, converts to yards by dividing by 27, and divides cubic feet by bag capacity to find retail bag counts."] }],
    faqs: []
  },
  {
    id: "soil",
    slug: "soil-calculator",
    name: "Soil Calculator",
    category: "construction",
    description: "Calculate volume of topsoil, compost, or potting soil needed for garden boxes and lawns.",
    searchTerms: ["soil", "compost", "garden bed", "soil volume", "potting mix"],
    seoTitle: "Soil Calculator — Garden Soil & Compost | ToolBox",
    seoDescription: "Calculate bulk soil or compost needed in cubic yards and standard retail bags for planter boxes and lawns.",
    inputs: [
      { id: "length", label: "Bed Length (ft)", type: "number", defaultValue: 8, min: 0.1 },
      { id: "width", label: "Bed Width (ft)", type: "number", defaultValue: 4, min: 0.1 },
      { id: "depth", label: "Soil Depth (inches)", type: "number", defaultValue: 6, min: 0.5 }
    ],
    outputs: [
      { id: "volumeCuFt", label: "Volume (cubic feet)", type: "number" },
      { id: "volumeCuYd", label: "Volume (cubic yards)", type: "number" },
      { id: "bags", label: "Bags of Soil (1 cu ft bags)", type: "number" }
    ],
    educationalContent: [{ title: "Soil and Gardening Bed Calculations", paragraphs: ["Determines the total cubic capacity of your planter box or lawn area. Standard bag size is assumed to be 1 cubic foot."] }],
    faqs: []
  }
];
