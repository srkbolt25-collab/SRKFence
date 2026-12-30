import type { ProductSeoPage } from './seo';

const threeD = '/products/galvanized-steel-pvc-coated-3d-v-bending-curved-welded-wire-mesh-fence-panel-high-security-perimeter-fencing-srk-fence-uae';
const square = '/products/square-welded-fence-premium-security-mesh-manufacturer-uae-srk-fence';
const images = 'https://res.cloudinary.com/dx9swmsqj/image/upload/';
const galvanizedExample = images + 'v1775072020/srkfence/products/wr3c3ycktn8yp4c5x5fc.jpg';
const greenExample = images + 'v1775072020/srkfence/products/p0xy9rny8h5bactclplu.jpg';
const blackExample = images + 'v1775072114/srkfence/products/rinlfru9maybwfitsoof.jpg';
const rectangleExample = '/products/pdf-mapped/rectangle-mesh-fence/rectangle-mesh-fence-01.webp';
const req = 'As per project requirements';
const parent = { label: 'Welded Mesh Fence – compare systems', href: '/products/welded-mesh-fence' };
const gi = { label: 'GI Welded Mesh', href: '/products/gi-welded-mesh' };
const ms = { label: 'MS Welded Mesh', href: '/products/ms-welded-mesh' };
const pvc = { label: 'PVC Coated Welded Mesh', href: '/products/pvc-coated-welded-mesh' };
const catalogue3D = { label: '3D V-bending welded mesh fence – catalogue specifications', href: threeD };
const catalogueSquare = { label: 'Square Welded Fence – catalogue specifications', href: square };
const antiClimb = { label: 'Anti-Climb 358 Fence', href: '/products/anti-climb-358-fence' };
const commercial = { label: 'Commercial & Industrial Fencing', href: '/applications/commercial-industrial' };
const warehouse = { label: 'Warehouses & Logistics Centres', href: '/applications/warehouses-logistic-centers' };
const residential = { label: 'Residential Fencing', href: '/applications/residential-fencing' };
const parks = { label: 'Schools & Public Parks', href: '/applications/schools-public-parks' };
const boundary = { label: 'Boundary Security Fencing', href: '/applications/boundary-security-fencing' };

export const weldedMeshVariantLinks = [gi, ms, pvc];

export const weldedMeshVariants: ProductSeoPage[] = [
  {
    slug: 'gi-welded-mesh',
    name: 'GI Welded Mesh',
    category: 'Welded Mesh Fencing',
    primaryKeyword: 'GI welded mesh supplier',
    secondaryKeywords: ['galvanized welded wire mesh', 'galvanised welded mesh fence', 'GI welded mesh panels', 'zinc coated welded mesh', 'galvanized steel mesh fencing'],
    metaTitle: 'GI Welded Mesh Supplier | Galvanized Mesh | SRK Fence',
    metaDescription: 'Specify GI welded wire mesh and galvanized fence panels with SRK Fence. Request a project quote for UAE, Bahrain, Qatar, Kuwait, Saudi Arabia, Iraq, Oman or Jordan.',
    h1: 'GI Welded Mesh',
    shortDescription: 'Galvanized welded steel wire mesh for perimeter panels, site boundaries and industrial enclosures. Specify the mesh opening, wire diameter, zinc finish and complete fence system to suit your project.',
    intro: 'GI welded mesh is a grid of steel wires joined at their intersections and protected by a zinc-based galvanized finish. Unlike chain link mesh, the welded intersections form a rigid grid rather than an interwoven diamond pattern. For procurement, the term GI alone is not a complete technical specification: the buyer needs to define the wire diameter, aperture, zinc coating requirement, panel dimensions and how the mesh connects to posts or framing. SRK Fence invites project enquiries for GI welded mesh across the UAE, Bahrain, Qatar, Kuwait, Saudi Arabia, Iraq, Oman and Jordan. Our existing welded fence catalogue includes galvanized steel options; the final mesh construction, coating process, country of manufacture and system scope must be confirmed against the specific quotation.',
    image: galvanizedExample,
    imageAlt: 'Silver-finish welded mesh fence panel from the SRK Fence 3D catalogue',
    imageCaption: 'Existing SRK Fence 3D mesh catalogue reference. Confirm the required GI coating process and panel specification in your quote.',
    regionalMarketSlug: 'welded-mesh-fence',
    specs: [
      { label: 'Base material', value: 'Steel wire with specified zinc coating; grade as per project requirements' },
      { label: 'Galvanizing process', value: req + ' – confirm before or after welding and required process' },
      { label: 'Wire diameter', value: req },
      { label: 'Mesh opening (aperture)', value: req + ' – square or rectangular layout to be approved' },
      { label: 'Zinc coating mass', value: req + ' – specify units and acceptance criteria' },
      { label: 'Panel height, width & form', value: req },
      { label: 'Posts, clamps & gates', value: req + ' – confirm complete assembly or mesh only' },
      { label: 'Quantity, documentation & destination', value: req },
    ],
    materialOptions: [
      { title: 'Galvanized wire before welding', description: 'When the mesh is fabricated from pre-galvanized wire, discuss the condition of the welded intersections and cut edges before approving the finish.', bullets: ['Specify wire core diameter', 'Agree inspection of welds and edges', 'Confirm repair requirements if applicable'] },
      { title: 'Galvanizing after fabrication', description: 'If the project calls for galvanizing of the fabricated grid, identify that requirement explicitly. Coating mass and appearance should be agreed rather than inferred from a silver finish.', bullets: ['State required zinc coating mass', 'Check panel dimensions after processing', 'Ask what coating documentation accompanies the order'] },
      { title: 'Panel geometry and system', description: 'The existing SRK Fence 3D catalogue mentions wire diameters of 3–6 mm and openings of 50 × 200, 50 × 100 and 50 × 150 mm for that specific product. These are reference configurations, not standard specifications for every GI mesh order.', bullets: ['Review flat or V-bent panel geometry', 'Compare square and rectangular apertures', 'Coordinate posts and fixings'] },
    ],
    keyFeatures: [
      'Zinc coating helps protect steel against atmospheric corrosion; exposure and coating quality affect service life.',
      'Welded intersections provide a defined opening pattern for visible perimeter boundaries.',
      'Specify galvanized posts, clamps and compatible fasteners rather than treating the mesh finish in isolation.',
      'Check drainage, contact with dissimilar materials and handling damage at exposed edges.',
      'Compare coating mass and process when reviewing supplier quotations, not only price per panel.',
      'For high-security sites, specify an engineered anti-climb system instead of relying on a GI finish alone.',
    ],
    applications: [commercial, warehouse, boundary, parks],
    internalLinks: [parent, ms, pvc, catalogue3D, catalogueSquare, antiClimb],
    faqs: [
      { question: 'What is GI welded mesh?', answer: 'GI welded mesh refers to galvanized steel wire mesh whose intersecting wires are welded into a grid. In fence applications the grid is fixed to a supporting frame or post system. The galvanized finish and its acceptance criteria should be specified separately from the aperture and wire thickness.' },
      { question: 'Is GI welded mesh suitable for coastal projects?', answer: 'A zinc finish may be suitable depending on salt exposure, wetting, coating mass and maintenance. For a coastal site, describe the environment and ask for an appropriate finish; a duplex or polymer-coated system may also be worth evaluating. No single coating life can be guaranteed from the term GI.' },
      { question: 'What is the difference between GI and MS welded mesh?', answer: 'GI describes a galvanized steel finish while MS describes a mild steel base material. Mild steel mesh may be galvanized, painted or supplied with another agreed finish. Compare the base material and coating separately and do not assume uncoated steel is suitable outdoors.' },
      { question: 'Can I order GI mesh for jobs in Saudi Arabia or Oman?', answer: 'Use the destination-specific welded mesh fencing page and share the site city, required quantity, mesh schedule and installation scope. SRK Fence can review the enquiry; availability, manufacture, delivery and commercial terms are confirmed in the quotation.' },
      { question: 'How should GI welded mesh be measured?', answer: 'State whether the aperture means clear opening or centre-to-centre wire spacing. Identify the core wire diameter and, where relevant, the finished dimension. Provide a drawing with fence height, panel width, end details and gates so quotations can be compared on an equivalent basis.' },
      { question: 'Does a GI welded mesh panel include posts and clamps?', answer: 'Not necessarily. The mesh panel and complete fence system may be quoted separately. Specify posts, base plates or embedded posts, clips, fasteners, gates and installation requirements in the bill of quantities.' },
    ],
    rfqChecklist: [
      'Drawing and total linear metres or panel quantity; list corners, changes in level and gates.',
      'Required height, width, mesh aperture definition and core wire diameter.',
      'Zinc coating mass, coating process and any inspection or documentation requirement.',
      'Exposure: outdoor, indoor, saline, industrial or sheltered; identify likely wet areas.',
      'Fixing method, post dimensions, foundation or existing concrete details.',
      'Destination city, shipment schedule, installation scope and packing requirements.',
    ],
    rfqPrompt: 'To request a GI welded mesh quotation, send your mesh schedule, BOQ and exposure requirements. List whether supply is mesh-only or includes the complete post and fixing system. SRK Fence will review your requested specification, delivery destination and any project approval documents before confirming the order.',
    marketNotes: {
      uae: 'For coastal and industrial sites, specify zinc finish and exposure.',
      bahrain: 'Describe marine exposure and the required coating inspection.',
      qatar: 'Provide panel schedules and finish requirements for infrastructure or facility boundaries.',
      kuwait: 'State the outdoor exposure and project-approved galvanizing specification.',
      'saudi-arabia': 'For long perimeter runs, include quantities, post spacing and site delivery details.',
      iraq: 'Confirm packing, transport destination and the complete fixing schedule.',
      oman: 'Distinguish coastal and inland exposure when selecting the finish.',
      jordan: 'Identify site conditions, fence geometry and supply or installation scope.',
    },
  },
  {
    slug: 'ms-welded-mesh',
    name: 'MS Welded Mesh',
    category: 'Welded Mesh Fencing',
    primaryKeyword: 'MS welded mesh supplier',
    secondaryKeywords: ['mild steel welded mesh', 'MS welded wire mesh panels', 'mild steel wire mesh fence', 'steel welded grid', 'MS mesh enclosure'],
    metaTitle: 'MS Welded Mesh Supplier | Mild Steel Mesh | SRK Fence',
    metaDescription: 'Request MS welded mesh for enclosures, partitions and fence projects. Specify mild steel wire, mesh size and finish for all eight SRK Fence target markets.',
    h1: 'MS Welded Mesh',
    shortDescription: 'Mild steel welded wire mesh for fabricated fence panels, enclosures, partitions and project-specific steel mesh assemblies. Define the base steel, geometry and surface protection before ordering.',
    intro: 'MS welded mesh is a welded grid manufactured from mild steel wire. Buyers often choose a mild steel base when planning frames, fabricated partitions, enclosures or fence assemblies, because the exact shape and finish can be specified to match the design. MS does not automatically mean galvanized, coated or suitable for an outdoor perimeter. A procurement document should distinguish the steel grade, wire diameter, clear opening, mesh dimensions and surface finish. Where steel is exposed to moisture or corrosive environments, specify a protective system appropriate to the site. SRK Fence accepts MS welded mesh enquiries for UAE, Bahrain, Qatar, Kuwait, Saudi Arabia, Iraq, Oman and Jordan; low-carbon steel wire is identified in our existing welded fencing catalogue, while the final MS grade, actual finish and dimensions must be agreed for each order.',
    image: rectangleExample,
    imageAlt: 'Existing rectangular welded mesh profile illustrations from the SRK Fence catalogue',
    imageCaption: 'Related rectangular welded mesh geometry from the SRK Fence catalogue, for design reference only. It is not a photograph of bare MS mesh.',
    regionalMarketSlug: 'welded-mesh-fence',
    specs: [
      { label: 'Base material', value: 'Mild steel wire; grade and mechanical properties as per project requirements' },
      { label: 'Wire diameter', value: req },
      { label: 'Aperture & measurement convention', value: req + ' – state clear opening or pitch' },
      { label: 'Sheet / panel dimensions', value: req },
      { label: 'Surface condition', value: req + ' – specify uncoated, painted, galvanized or other approved finish' },
      { label: 'Weld quality & tolerances', value: req },
      { label: 'Edge, frames & fixing method', value: req },
      { label: 'Quantity, packing & delivery', value: req },
    ],
    materialOptions: [
      { title: 'Uncoated mild steel specification', description: 'An uncoated MS grid may be considered for fabrication or sheltered applications where the designer has addressed corrosion. Do not assume the uncoated mesh is a standard stocked item.', bullets: ['Define the required wire grade', 'Agree permissible surface condition', 'Confirm post-fabrication protection'] },
      { title: 'Coating after fabrication', description: 'If the mesh will become part of a welded frame, plan cutting, joining and edge treatment before applying the final surface protection. Specify the approved paint or coating system and inspection criteria.', bullets: ['Identify fabrication sequence', 'State required preparation and finish', 'Include touch-up procedures for edges'] },
      { title: 'Alternative coated systems', description: 'For an exterior boundary, compare the MS base with GI and PVC-coated options. The square welded fence catalogue describes several square-aperture examples, including 25 × 25, 30 × 30, 50 × 50 and 75 × 75 mm. These belong to that related catalogue product; do not assume these sizes are available for every MS configuration.', bullets: ['Confirm aperture and pitch on drawings', 'Assess corrosion exposure', 'Request equivalent quotations by finish'] },
    ],
    keyFeatures: [
      'A defined welded grid can suit framed infill, partitions and enclosure designs, subject to engineering requirements.',
      'Mesh layout, wire thickness and support spacing must be selected together for the intended loads.',
      'Separate base material and finish in the BOQ to avoid comparing raw steel with finished galvanized panels.',
      'Specify edge termination, cutting tolerances and mechanical attachment points before fabrication.',
      'An exterior finish requires a suitable protection and maintenance plan; plain MS alone is not corrosion protection.',
      'Protect the mesh from damage during storage, transport and installation; agree responsibility for finish repairs.',
    ],
    applications: [commercial, warehouse, boundary, residential],
    internalLinks: [parent, gi, pvc, catalogueSquare, catalogue3D, antiClimb],
    faqs: [
      { question: 'What is MS welded mesh?', answer: 'MS welded mesh is a grid of mild steel wires welded at their intersections. It is a description of the steel base and fabrication method, not a coating specification. Establish the grade, aperture, dimensions, weld quality and finish on the order.' },
      { question: 'Can MS welded mesh be used outdoors?', answer: 'Mild steel can corrode when exposed to moisture. An outdoor application needs a coating or protection system appropriate for its exposure, plus suitable fixings and inspection. Ask SRK Fence to review your project finish requirements before selection.' },
      { question: 'How is MS mesh different from galvanized mesh?', answer: 'MS indicates mild steel. Galvanized mesh has a zinc finish on its steel substrate. A mild steel grid may subsequently be galvanized; therefore a comparison should include the grade, wire size, aperture and coating rather than treating the two terms as mutually exclusive wire types.' },
      { question: 'Can MS mesh be specified for framed partitions?', answer: 'Submit the frame drawing, attachment details, aperture, dimensions, wire grade and intended use. The mesh and supporting structure must satisfy the actual application requirements. A generic mesh name does not establish load capacity or safety compliance.' },
      { question: 'What determines the price of MS welded mesh?', answer: 'The requested wire size, aperture, mesh dimensions, quantity, fabrication, finish, packing and destination all affect the quoted scope. Provide complete details so the supplier can prepare a comparable offer without assuming a mesh weight or unit price.' },
      { question: 'Can I request a quote for Iraq, Jordan or other Gulf markets?', answer: 'Yes, submit your project destination and specification for review. Use the regional welded mesh fencing links for local project context. Delivery, commercial terms, availability and installation scope are confirmed on the quotation.' },
    ],
    rfqChecklist: [
      'Project use: mesh infill, internal enclosure, partition or external boundary.',
      'Mild steel grade, core wire diameter, clear opening or centre spacing.',
      'Dimensions and quantities, with drawings for trims, corners and cutouts.',
      'Surface finish and responsibility for fabrication-stage or site-applied corrosion protection.',
      'Frame, support and fixing interface; include load and safety criteria if applicable.',
      'Packing, destination city, delivery schedule and inspection documents.',
    ],
    rfqPrompt: 'For an MS welded mesh quote, send your fabrication or mesh drawings together with the steel grade, wire diameter, aperture, quantity and finish. Identify whether mesh-only supply or a complete fence assembly is required. Where the specification is incomplete, request clarification before confirming an order.',
    marketNotes: {
      uae: 'Include fabrication drawings and intended indoor or outdoor finish.',
      bahrain: 'Define surface protection wherever steel will encounter marine exposure.',
      qatar: 'Confirm mesh dimensions and interfaces with frames or partitions.',
      kuwait: 'Specify protective finish and handling for exposed steel surfaces.',
      'saudi-arabia': 'Share fabrication schedules and project-approved material specifications.',
      iraq: 'Provide dimensions, packing and receiving-site information for quotation.',
      oman: 'Assess exposure before specifying uncoated or protected mild steel.',
      jordan: 'Include the intended enclosure use and complete assembly details.',
    },
  },
  {
    slug: 'pvc-coated-welded-mesh',
    name: 'PVC Coated Welded Mesh',
    category: 'Welded Mesh Fencing',
    primaryKeyword: 'PVC coated welded mesh supplier',
    secondaryKeywords: ['PVC coated welded wire mesh', 'PVC coated welded mesh fence', 'green welded mesh panels', 'polymer coated steel mesh fencing', 'PVC coated 3D welded fence'],
    metaTitle: 'PVC Coated Welded Mesh Supplier | SRK Fence',
    metaDescription: 'Specify PVC coated welded steel mesh for visible perimeter fencing. Request coating, colour, aperture and panel quotes across the UAE and seven regional markets.',
    h1: 'PVC Coated Welded Mesh',
    shortDescription: 'Polymer-coated welded steel mesh for clean-looking perimeter fences, landscaped boundaries and commercial sites. Specify the PVC coating, underlying wire, colour and panel geometry for the actual exposure.',
    intro: 'PVC coated welded mesh consists of a welded steel wire grid with a specified polyvinyl chloride finish. Buyers select this type of mesh when a defined colour and protected steel surface are important in addition to visibility through the fence. PVC coating is not identical to polyester powder coating, even where the finished panels look similar. The order should explicitly identify the coating material, steel substrate, core and finished wire diameter, required colour and treatment of welds or cut edges. SRK Fence’s existing made-in-UAE 3D V-bending welded wire mesh fence catalogue lists galvanized steel and PVC-coated or alternative polyester finish options for that specific system. For projects in the UAE, Bahrain, Qatar, Kuwait, Saudi Arabia, Iraq, Oman and Jordan, request the PVC construction and supporting specifications in the quotation rather than assuming every pictured panel has the same finish or manufacturing origin.',
    image: greenExample,
    imageAlt: 'Green 3D welded perimeter mesh panels from the SRK Fence product catalogue',
    imageCaption: 'SRK Fence 3D welded panel catalogue reference. The catalogue lists PVC and polyester finish options; confirm PVC as the selected coating in your quotation.',
    imageGallery: [
      { src: blackExample, alt: 'Dark finish 3D welded fence perimeter catalogue reference', caption: 'Dark-finish 3D reference – confirm coating chemistry and colour.' },
      { src: rectangleExample, alt: 'Rectangular welded mesh fence configuration and fixing details', caption: 'Related rectangular mesh geometry – specify the panel configuration.' },
      { src: images + 'v1775072114/srkfence/products/dlydwwdclt999lidrngi.jpg', alt: 'Green V-bent welded mesh panel with posts', caption: '3D panel and post system reference – specify complete assembly.' },
    ],
    regionalMarketSlug: 'welded-mesh-fence',
    specs: [
      { label: 'Base wire', value: 'Steel wire; galvanized substrate or other approved substrate as per project requirements' },
      { label: 'Surface finish', value: 'PVC coating; application method, adhesion and acceptance as per project requirements' },
      { label: 'Core / finished wire diameter', value: req + ' – specify both values separately' },
      { label: 'Mesh opening & panel profile', value: req },
      { label: 'PVC coating thickness', value: req + ' – confirm PVC-specific value, not a polyester specification' },
      { label: 'Colour', value: req + ' – approve RAL reference or physical sample if needed' },
      { label: 'Panel dimensions, posts & clamps', value: req },
      { label: 'Exposure, quantity & documentation', value: req },
    ],
    materialOptions: [
      { title: 'Galvanized steel with PVC finish', description: 'A galvanized substrate with a separately specified polymer layer can be evaluated where corrosion protection and colour are both important. Confirm the construction, coating continuity and cut-edge treatment.', bullets: ['Identify the zinc finish beneath PVC', 'Agree PVC coating thickness and colour', 'Check adhesion and damage acceptance criteria'] },
      { title: '3D welded panel configuration', description: 'The related 3D V-bending catalogue lists a 2,500 mm standard width, panel height 700–4,000 mm and 2–4 reinforcing bends depending on height. These are catalogue references for that system only, subject to confirmation for the selected PVC variant.', bullets: ['Review V-bend profile and aperture', 'Match clamps to posts and panel thickness', 'Confirm width and height on approval drawings'] },
      { title: 'Colour and alternative finishes', description: 'The 3D catalogue lists green RAL 6005, black RAL 9005 and grey RAL 7016. Ask which colours and exact coating system can be supplied for your order. A similar appearance does not establish that a product uses PVC rather than polyester.', bullets: ['Confirm coating material in writing', 'Approve colour sample where required', 'Coordinate finish across panels and gates'] },
    ],
    keyFeatures: [
      'Colour can help coordinate fence panels with landscaping, buildings and adjacent gates.',
      'A welded grid keeps the boundary visually open while establishing a defined enclosure.',
      'A correctly specified coating helps protect the substrate; durability depends on exposure, adhesion and handling.',
      'Use compatible clamps and attachments to limit unnecessary abrasion or damage to the polymer layer.',
      'Check coating condition at welds, ends and site modifications, and agree the approved repair method.',
      'PVC-coated mesh is not ECO PVC hoarding: this is an open steel wire grid, not a solid construction-site screen.',
    ],
    applications: [commercial, residential, parks, warehouse],
    internalLinks: [parent, gi, ms, catalogue3D, catalogueSquare, antiClimb],
    faqs: [
      { question: 'What is PVC coated welded mesh?', answer: 'It is welded steel wire mesh finished with a specified PVC layer. The underlying wire and coating process need to be stated independently. Panel geometry, colour and fixing details are determined by the intended use and approved project specification.' },
      { question: 'Is PVC coating the same as powder coating?', answer: 'No. PVC is polyvinyl chloride; a polyester powder coating is a different finish chemistry and process. The two can look similar, so request the exact material, coating thickness and acceptance documentation when comparing quotes.' },
      { question: 'What size and colour can I order?', answer: 'Confirm the required aperture, dimensions, wire core size and colour in the RFQ. The existing 3D product catalogue lists RAL 6005, RAL 9005 and RAL 7016 as example colours for that system; final PVC-specific options are subject to quotation.' },
      { question: 'Can PVC coated mesh be used in Gulf outdoor conditions?', answer: 'Specify UV exposure, temperature, salt exposure where relevant, substrate protection and coating acceptance criteria. An appropriate finish should be selected against the actual conditions, rather than assuming one coating or lifetime fits all eight markets.' },
      { question: 'Is PVC coated welded mesh the same as PVC hoarding?', answer: 'No. Welded mesh is a wire grid fixed to a structure, with visibility through the openings. A PVC hoarding system is intended for a different enclosure requirement, often for visual screening at construction sites. Specify which function your project needs.' },
      { question: 'How do I compare PVC and GI welded mesh quotes?', answer: 'Compare identical mesh geometry, core wire diameter, panel and post configuration, coating specifications, quantities and delivery terms. A PVC-coated system may also use galvanized steel underneath. Only compare pricing once the underlying construction and scope are clear.' },
    ],
    rfqChecklist: [
      'Fence plan, panel quantity, height, width, apertures and 3D or flat profile.',
      'Core steel wire diameter and finished coated diameter with measurement tolerances.',
      'Required PVC chemistry, coating thickness, colour and underlying zinc finish if applicable.',
      'Outdoor exposure and quality requirements, including coating damage acceptance.',
      'Post, clamp, gate and access interface drawings; distinguish mesh-only from system supply.',
      'Project city, packing, delivery schedule and installation or approval-document scope.',
    ],
    rfqPrompt: 'Send your PVC coated welded mesh BOQ, finish schedule and panel drawing to SRK Fence. Specify PVC rather than a generic coloured or powder-coated finish and state the destination city, quantity, preferred colour and fixing system. The team can review your enquiry and confirm the suitable configuration and commercial terms.',
    marketNotes: {
      uae: 'Define colour, polymer finish and UV or coastal exposure for the site.',
      bahrain: 'Specify under-coating protection and finish for marine exposure.',
      qatar: 'Coordinate panel colour and geometry with approved site drawings.',
      kuwait: 'Identify temperature and sunlight exposure in coating requirements.',
      'saudi-arabia': 'Provide a colour schedule, fence elevations and project delivery plan.',
      iraq: 'Agree colour, packing and coating protection during transport.',
      oman: 'Distinguish saline coastal exposure from inland conditions.',
      jordan: 'Confirm landscape colour coordination and panel fixing requirements.',
    },
  },
];
