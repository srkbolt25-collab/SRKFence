// Verified active catalogue records, checked 2026-12-29. Keep their existing product URLs.
export const catalogueProfiles = [
  {
    slug: 'galvanized-steel-pvc-coated-3d-v-bending-curved-welded-wire-mesh-fence-panel-high-security-perimeter-fencing-srk-fence-uae',
    label: '3D V-Bending Welded Mesh Fence',
    description: 'Galvanized steel PVC-coated 3D curved welded wire mesh panels for commercial and industrial perimeter fencing. Request project-specific dimensions and coating details.',
    parent: 'welded-mesh-fence', market: 'welded-mesh-fence',
  },
  {
    slug: 'square-welded-fence-premium-security-mesh-manufacturer-uae-srk-fence',
    label: 'Square Welded Fence',
    description: 'Square welded mesh fence panels for residential, commercial and industrial perimeters; request mesh opening, wire diameter, panel dimensions and coating.',
    parent: 'welded-mesh-fence', market: 'welded-mesh-fence',
  },
  {
    slug: 'ppgi-steel-fence-panels-for-construction-sites-and-temporary-perimeter-fencing-in-uae',
    label: 'PPGI Steel Fence Panels',
    description: 'Pre-painted galvanized steel fence panels for construction-site boundaries and temporary perimeters. Request sheet profile, height, finish and support details.',
    parent: 'temporary-fence-panels', market: 'temporary-fence-panels',
  },
  {
    slug: 'panel-and-post-system',
    label: 'Panel & Post System',
    description: 'Panel and post systems for welded mesh fence installations. Discuss post profile, panel connections, foundations, corners and gate interfaces with SRK Fence.',
    parent: 'welded-mesh-fence', market: 'welded-mesh-fence',
    image: '/products/pdf-mapped/panel-post-system/panel-post-system-01.webp',
    sections: [
      { title: 'Panel and post system selection', content: 'The posts, mesh panels and connectors form one fence assembly. A buyer should confirm panel width and height, post spacing, connection detail and the proposed foundation before ordering. The appropriate arrangement depends on fence height, ground conditions, alignment, wind exposure and the selected fence panel.' },
      { title: 'What to include in your enquiry', content: 'Provide a boundary drawing with overall running metres, corners, slope changes, gate positions and existing concrete or soil conditions. Identify whether posts are to be set in new foundations or attached to existing concrete, and ask for compatible clamps, fasteners and base plates where required. Confirm the steel finish and coating separately. Request a coordinated bill of materials rather than calculating posts independently of panels.' },
    ],
  },
  {
    slug: 'pvc-privacy-fence',
    label: 'PVC Privacy Fence',
    description: 'PVC privacy fencing for visual screening and property boundaries. Request panel style, screening requirement, height, posts and gate configuration.',
    parent: 'eco-pvc-hoarding-fence', market: 'pvc-fence',
    image: '/products/pdf-mapped/pvc-privacy-fence/pvc-privacy-fence-01.webp',
    sections: [
      { title: 'Privacy fencing and visual screening', content: 'PVC privacy fencing is considered when the objective is to restrict sightlines around a property or outdoor area. It differs from an open chain link or welded mesh perimeter, which prioritises visibility. Decide how much screening is needed, whether gates will be part of the same boundary, and what appearance is appropriate for the surrounding property.' },
      { title: 'Ordering checklist', content: 'Send the boundary dimensions, desired fence height, preferred finish, screening requirement and gate layout. Solid or closely spaced screening can change the wind loading on the fence; ask for project-specific post and foundation details. Confirm the actual panel construction, finish, cleaning guidance and installation scope before approving a quotation. Do not assume that a decorative PVC fence has the same security or structural performance as a dedicated security mesh system.' },
    ],
  },
  {
    slug: 'high-security-gate-systems',
    label: 'High-Security Gate Systems',
    description: 'Security gate systems for controlled perimeter access. Request opening dimensions, operating requirements, fence interface and project-specific security documentation.',
    parent: 'anti-climb-358-fence', market: 'anti-climb-358-fence',
    image: '/products/pdf-mapped/high-security-gate-systems/high-security-gate-systems-01.webp',
    sections: [
      { title: 'Gate and perimeter coordination', content: 'A security gate should be specified together with the perimeter it serves. Define the required clear opening, pedestrian or vehicle use, operating frequency, adjacent fence height and available space. The opening arrangement, gate supports and hardware must be coordinated with the site layout; the gate should not be selected only by its advertised width.' },
      { title: 'Project quotation requirements', content: 'Provide the opening schedule, drawings, required access-control interface, proposed foundation and operating arrangement. Specify the required security performance and request supporting test or approval documentation where the project calls for it. Confirm responsibility for gate hardware, installation, controls, commissioning and maintenance. No particular security rating is implied without project-specific evidence.' },
    ],
  },
] as const;

export const catalogueAliases: Record<string, string> = {
  'panel-post-system': 'panel-and-post-system',
  'srk-eco-pvc-hoarding-fence-system-pvc-coated-hoarding-fence-panels': 'eco-pvc-hoarding-fence',
};

export const catalogueProfile = (slug: string) => catalogueProfiles.find(item => item.slug === slug);
