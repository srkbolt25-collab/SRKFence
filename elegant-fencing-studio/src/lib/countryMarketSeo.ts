import type { Metadata } from 'next';
import { buildSeoMetadata, siteUrl, type CountryPage, type StaticSeoProfile } from '@/lib/seo';

// English-language regional variants. These are market targets, not office locations.
export const regionalLocales = {
  uae: 'en-AE',
  bahrain: 'en-BH',
  qatar: 'en-QA',
  kuwait: 'en-KW',
  'saudi-arabia': 'en-SA',
  iraq: 'en-IQ',
  oman: 'en-OM',
  jordan: 'en-JO',
} as const;

type MarketSlug = keyof typeof regionalLocales;
type TopicGroup = 'wire' | 'mesh' | 'temporary' | 'privacy' | 'topping' | 'application';
type MarketGuide = {
  short: string;
  overview: string;
  logistics: string;
  checks: Record<TopicGroup, string>;
};

const markets: Record<MarketSlug, MarketGuide> = {
  uae: {
    short: 'Compare UAE site supply and installation scope.',
    overview: 'A fence package for a Dubai or Sharjah refurbishment may need to interface with an existing pavement or gate, while a new industrial perimeter in Abu Dhabi may be planned from drawings before the site is ready. Provide the emirate, site drawings and any consultant-approved specification at enquiry stage.',
    logistics: 'State whether the quotation is for materials delivered to site or includes installation. Agree on access for unloading, sequencing with civil works, fixing details, and which party supplies concrete bases. For exposed coastal sites, discuss the required corrosion protection rather than relying on the finish colour alone.',
    checks: {
      wire: 'For an existing paved compound, check line and corner post positions, existing bases, gate openings and tensioning requirements before measuring the mesh quantity.',
      mesh: 'On an occupied commercial site, coordinate panel joints, base plates or embedded posts and gate interfaces with the existing layout; request a matching finish schedule.',
      temporary: 'For staged construction or road-facing compounds, distinguish portable panels from solid hoarding. Request clarification on supports, permitted access, relocation and the site-specific stability design.',
      privacy: 'Determine whether the brief is screening, coated open mesh or visual privacy; these are different fence systems. For projects with an architectural colour requirement, confirm the sample and finish.',
      topping: 'Where a security or farm topping is requested, identify the approved fence structure, safe installation scope and owner requirements before asking for wire quantities.',
      application: 'For live premises, agree how the fence works will be phased with existing gates, civil interfaces and contractor access so the quotation does not assume an unobstructed site.',
    },
  },
  bahrain: {
    short: 'Review coatings, shipment and site handover for Bahrain.',
    overview: 'For a Bahrain enquiry, separate the requirements of a small commercial boundary in Manama or Riffa from those of an industrial or coastal site near Sitra or Muharraq. The exposure and receiving conditions, rather than the country name alone, should determine coating and packaging selections.',
    logistics: 'SRK Fence is based in the UAE. Ask for a clear delivered-material scope and confirm shipping, import arrangements, unloading responsibility and whether local installation is separately arranged. Request a coating description and suitable protection during transport for coated products.',
    checks: {
      wire: 'For a salt-exposed boundary, ask how the galvanized substrate, coating, ties and post finish are specified together; do not assume a PVC colour is a corrosion rating.',
      mesh: 'For a tightly constrained urban site, include each corner or short return in the panel schedule and clarify how replacement panels will match the original finish.',
      temporary: 'For a compact worksite, identify the pedestrian frontage, delivery opening, storage space for spare panels and the method for repositioning the temporary boundary.',
      privacy: 'Confirm privacy and appearance at the frontage, exposure on the reverse side, and what coating or panel finish will be accepted by the project reviewer.',
      topping: 'Quote toppings as distinct components from the main fence, with brackets and authorised installation scope identified in the order.',
      application: 'For a Bahrain industrial refurbishment, record which fence sections stay in service, whether the interface is existing concrete or new civil works, and the nominated handover point.',
    },
  },
  qatar: {
    short: 'Plan construction phases and RFQ delivery in Qatar.',
    overview: 'A Doha or Lusail construction enclosure may be rearranged as phases change; a permanent warehouse or industrial perimeter in Mesaieed requires a different handover and maintenance plan. Identify whether the requested product is temporary or permanent before comparing specifications.',
    logistics: 'For UAE-origin supply enquiries, provide the final receiving location, programme milestones, gate schedule and whether the goods will be delivered as a complete package or separated by phase. Agree the approved shop-drawing and sample review process with the project team before ordering.',
    checks: {
      wire: 'For a phased warehouse or construction perimeter, separate rolls and accessories by work zone to avoid treating every section as the same height or end condition.',
      mesh: 'Provide the panel schedule, gate interfaces and finish acceptance criteria with the consultant review documents; confirm which sections require permanent rigid panels.',
      temporary: 'Ask whether the boundary must be moved between construction phases, what equipment will handle the panels and which components remain reusable when the alignment changes.',
      privacy: 'Confirm whether visual screening is needed on the public-facing boundary or only within the site. Check the agreed support and access arrangement before selecting solid panels.',
      topping: 'For a permanent site, separate the approved wire topping and its support details from the base fence scope and obtain project-specific review.',
      application: 'Compare construction mobilisation needs with the final operational boundary. Identify separate handover milestones, permanent access points and which accessories are needed in each phase.',
    },
  },
  kuwait: {
    short: 'Review exposed boundaries, finishes and receiving scope.',
    overview: 'For a Kuwait City commercial boundary or a project in Ahmadi or Jahra, confirm the actual site exposure and extent of the fence rather than choosing solely by the lowest running-metre price. Specify the required surface protection and the type of ground or existing supporting structure.',
    logistics: 'Provide the delivery destination in Kuwait and identify the party arranging freight, import formalities, unloading and installation. Compare quotations on a consistent basis, including posts, gate hardware, bracing or supports, finish and any replacement components.',
    checks: {
      wire: 'Separate the mesh price from the installed system cost by listing posts, corner assemblies, tension wire, fittings and gates. For exposed locations, request the wire and post coating descriptions.',
      mesh: 'Request the exact panel width, height, mesh opening, wire diameter and clamp system so alternative offers can be compared as like-for-like systems.',
      temporary: 'Where dust screens or solid panels are considered, obtain project-specific stability review and identify all feet, clamps and approved supports in the quotation.',
      privacy: 'Compare a coated open fence against solid screening based on the actual privacy and maintenance brief. Confirm agreed colour, exposure and support arrangement.',
      topping: 'Confirm the permitted wire type and supporting brackets with the buyer or project specification; include their finish and quantities separately.',
      application: 'For a facility extension, align the fence package with the actual ground and civil-work scope, vehicle access and approved maintenance arrangements.',
    },
  },
  'saudi-arabia': {
    short: 'Plan project batches, specifications and delivery across Saudi Arabia.',
    overview: 'A Riyadh development, a coastal Jeddah site and an industrial location near Dammam or Jubail can have different exposure, sequencing and receiving requirements. Separate site-specific corrosion protection, perimeter lengths, gates and handover milestones in the procurement brief.',
    logistics: 'For enquiries supplied from the UAE base, state the final Saudi delivery city and whether the project calls for a single shipment or multiple releases. Specify what is included in freight, import documentation, unloading, site installation and acceptance; long delivery routes make correct packing lists and spare component counts useful.',
    checks: {
      wire: 'For long perimeter runs, provide a measured section schedule with distinct heights, gate openings, end assemblies and coating requirements; request roll and accessory counts per delivery batch.',
      mesh: 'Prepare a panel and post schedule per zone, including approved mesh and coating specifications. Confirm the components needed for a complete rigid boundary rather than ordering panels alone.',
      temporary: 'For a large multi-phase development, record the sequence of temporary boundaries, access gates, repeat-use expectations and agreed support requirements so staged quantities are clear.',
      privacy: 'Distinguish coated visibility fencing from opaque construction screening. For a coastal or exposed location, identify the environment and project-approved support design in the brief.',
      topping: 'For restricted facilities, the buyer should supply the approved perimeter and topping specification; quote the package without assuming a specific authority approval.',
      application: 'For widely distributed work packages, define the receiving site, installation ownership, interface drawings and separate handover milestones for each perimeter section.',
    },
  },
  iraq: {
    short: 'Confirm receiving city, freight and complete component packages.',
    overview: 'An enquiry for Baghdad, Basra, Erbil or another Iraqi city needs a precise receiving location. For reconstruction, industrial or agricultural projects, first clarify whether existing posts and foundations are retained or whether the entire fence system is required. Coastal or wet exposure and inland dust conditions should be described by the project team.',
    logistics: 'SRK Fence reviews regional enquiries from its UAE base. State the proposed delivery destination, required documentation, freight and import responsibilities, unloading conditions and local installer scope. Ask for itemised packages identifying loose accessories, fixings and replacement components to avoid missing parts at the receiving site.',
    checks: {
      wire: 'When replacing sections of an existing wire fence, provide photos and measured post spacing, mesh opening and attachment details to identify compatible components.',
      mesh: 'If a rigid panel fence is being purchased as a new system, list panels, posts, clamps, gates and finish together. For an existing boundary, verify dimensions before ordering replacements.',
      temporary: 'For refurbishment or staged work, describe whether panels will be moved repeatedly and how the delivered kit will be stored. Confirm feet, clamps and gates in the package.',
      privacy: 'If the project brief needs screening, confirm whether solid hoarding or coated open mesh is expected and whether any existing foundation will be reused.',
      topping: 'Check compatibility with the approved supporting fence and obtain the project owner’s authorisation before adding wire topping to an existing boundary.',
      application: 'For a remote or reconstruction project, distinguish replacement works from a new perimeter package and clarify who handles site preparation, unloading and installation.',
    },
  },
  oman: {
    short: 'Compare coastal and inland project requirements in Oman.',
    overview: 'For Muscat, Sohar, Salalah, Duqm or inland locations such as Nizwa, describe whether the site is marine-exposed, industrial, inland or on uneven ground. These distinctions affect finish, foundation interfaces, maintenance access and delivery planning.',
    logistics: 'Provide the destination and whether the receiving area has constraints on handling long panels or rolls. Confirm delivery and installation responsibilities from the UAE base, project-approved finish and packing list, especially where a site has multiple work fronts.',
    checks: {
      wire: 'If the alignment follows an uneven or long boundary, provide surveyed sections and changes in level instead of estimating from a straight-line plot dimension.',
      mesh: 'Rigid panels require a measured panel schedule along level changes and returns. For industrial or coastal sections, request the finish specification and fixing-system details.',
      temporary: 'At a coastal or exposed project, describe the actual wind exposure and site-approved supports, especially if solid screens are requested; include relocation requirements.',
      privacy: 'For a coastal or hillside property, describe exposure and appearance requirements separately and confirm the approved support and ground interface.',
      topping: 'For farm or industrial fencing, identify the intended use, authorised topping arrangement and whether the existing posts and fixing hardware are included for replacement.',
      application: 'For a site with varied terrain, distinguish straight sections, corners, level changes and service openings on the drawings; identify access for future maintenance.',
    },
  },
  jordan: {
    short: 'Plan freight, terrain and site-specific fitting requirements.',
    overview: 'For an Amman, Zarqa or Irbid compound, request site dimensions and identify level changes or existing pavement; for a coastal or port-related project near Aqaba, describe the actual exposure and finish requirements. Fencing selection should follow the site conditions, not a uniform country-wide specification.',
    logistics: 'For UAE-origin supply, confirm the final Jordan receiving address, delivery and import scope, local installation responsibilities and how the packages will be moved and stored. For constrained access or uneven ground, provide drawings before confirming a panel width or roll schedule.',
    checks: {
      wire: 'Where boundaries step or follow slopes, record the measured lengths, corner positions and gate openings, and ask how the proposed mesh and post system will meet the surveyed alignment.',
      mesh: 'For a stepped site or existing masonry, discuss panel widths, post locations, base interfaces and the agreed finish rather than assuming a standard flat run.',
      temporary: 'At an urban construction site, record limited storage, delivery access and the stages at which boundary panels will be relocated or removed.',
      privacy: 'Clarify the visibility or screening requirement at each boundary, including any existing walls, changes in level and the handling of delivered panels.',
      topping: 'Where a project calls for wire topping, use the approved project specification and identify compatible supporting components rather than substituting a generic product.',
      application: 'For hilly or constrained plots, provide survey information, access and civil-interface details; separate the fence supply scope from foundations and installation work.',
    },
  },
};

type Topic = { group: TopicGroup; meta: string; advice: string };
const topics: Record<string, Topic> = {
  'chain-link-fence': { group: 'wire', meta: 'GI and PVC mesh, wire, posts and gates.', advice: 'Compare the galvanized wire option with PVC-coated galvanized wire using the required core wire diameter, mesh opening, height and finish. Specify line and end assemblies, tensioning components and gate openings along with the mesh. Quote complete running lengths rather than mesh rolls alone.' },
  'pvc-coated-chain-link-fence': { group: 'wire', meta: 'Coated mesh, wire sizes and complete fence kits.', advice: 'Ask for the steel core diameter and finished coated diameter separately, the mesh opening, coating description and matching posts and fittings. Discuss appearance, exposure and repair or replacement of damaged coated components. Compare a complete fence system with chain link supplied as mesh only.' },
  'welded-mesh-fence': { group: 'mesh', meta: 'Rigid panels, galvanized or coated finishes, posts.', advice: 'List panel width and height, mesh opening, wire diameter, coating and post/clamp arrangement. For a rigid fence, account for corners, gates and changes in level; a panel schedule is more useful than an approximate running length alone. Confirm which mesh configuration is actually offered before ordering.' },
  'anti-climb-358-fence': { group: 'mesh', meta: '358 security mesh, panel and post specifications.', advice: 'Specify the project-approved mesh, panel height, post and fixing system, coating and complete boundary requirements. Ask for documented configuration and performance evidence where required; the description “358” alone is not a certification or a guarantee of compliance.' },
  'temporary-fence-panels': { group: 'temporary', meta: 'Portable panels, feet, clamps and project scope.', advice: 'List the required boundary length, access openings, expected deployment duration and whether the panels will be relocated. Identify feet, clamps and approved supports as separate components; solid screening or an exposed location can change the stability assessment.' },
  'pvc-fence': { group: 'privacy', meta: 'Compare coated mesh, privacy and screening options.', advice: 'Distinguish PVC-coated steel wire from a solid PVC privacy or screening system. They serve different purposes and require different support and fixing details. Confirm the exact product and colour in the offer; PVC coating does not mean that the whole fence is made of plastic.' },
  'pvc-hoarding-fence': { group: 'temporary', meta: 'Construction screening, panels and support systems.', advice: 'For a construction site enclosure, state the required screen height, visible finish, access gates, expected duration and whether reuse is planned. Check which posts, supports and fixings are included. Obtain project-specific approval for the support arrangement, particularly when opaque panels are specified.' },
  'barbed-wire': { group: 'topping', meta: 'Galvanized wire and project boundary requirements.', advice: 'Identify the intended farm or authorised perimeter application, the required finished wire specification and the approved supporting system. Keep the order quantities and accessories separate from the fence mesh and confirm the scope of installation.' },
  'razor-wire': { group: 'topping', meta: 'Security wire options and authorised project scope.', advice: 'Specify the project-approved security wire configuration, coating, supporting components and intended lawful site use. Secure handling and qualified installation should be agreed with the authorised contractor; verify the product against the approved specification rather than assuming a universal configuration.' },
  'construction-site-fencing': { group: 'temporary', meta: 'Temporary panels, hoarding and site quote requirements.', advice: 'Start with the work-zone plan and access requirements, then distinguish temporary mesh panels from opaque hoarding. Request quantities by work phase, approved supports and gate openings. Avoid assuming that materials alone include relocation, civil work or installation.' },
  'warehouse-fencing': { group: 'application', meta: 'Compare mesh, gates and commercial perimeter options.', advice: 'Compare chain link and welded mesh according to the visibility, appearance, operational access and maintenance brief. Provide the site-approved gate schedule and identify whether the warehouse boundary is an existing or new system. Keep product quantities separate from site works in the RFQ.' },
  'oil-gas-fencing': { group: 'application', meta: 'Project-approved perimeter materials and coating scope.', advice: 'Provide the operator-approved specifications, site exposure and scope of supply; approval criteria can vary by project. Compare the requested fence system, coatings and component documentation, and clarify that no compliance or operator approval is claimed without evidence.' },
  'data-center-security-fencing': { group: 'application', meta: 'Project-defined security mesh and perimeter procurement.', advice: 'Use the project’s approved security specification and the facility owner’s procurement documentation. Request product-specific performance evidence, material finish and the full fence package. Do not treat a generic “high security” description as a tested rating or certification.' },
  'industrial-fencing': { group: 'application', meta: 'Industrial mesh, steel fencing and complete supply scope.', advice: 'Different factory, logistics and equipment compounds have different boundary requirements. Compare steel or mesh systems using the required height, finish, maintenance plan and approved site drawings, while distinguishing the material package from civil and installation responsibilities.' },
  'farm-fencing': { group: 'wire', meta: 'Wire, mesh, posts and agricultural boundary options.', advice: 'State the animal type, boundary lengths, terrain and authorised project use. Choose the approved mesh openings and height for the containment requirement and include posts, fittings and gates. The same wire type is not automatically suitable for all animal or farm applications.' },
  'boundary-security-fencing': { group: 'application', meta: 'Perimeter fence systems and project-defined requirements.', advice: 'Begin with the owner-approved boundary specification and intended security level. Request consistent proposals for the complete fence, accessories and gates, including material, coating and documented performance where specified. Confirm what is included without assuming a certified security rating.' },
};

function marketInfo(slug: string) {
  return markets[slug as MarketSlug];
}

export function getMarketGuide(country: CountryPage, topicSlug?: string) {
  const market = marketInfo(country.slug);
  const topic = topicSlug ? topics[topicSlug] : undefined;
  return {
    overview: market.overview,
    logistics: market.logistics,
    advice: topic?.advice,
    check: topic ? market.checks[topic.group] : undefined,
  };
}

export function regionalAlternates(segment?: string) {
  return Object.fromEntries(
    Object.entries(regionalLocales).map(([slug, language]) => [
      language, `${siteUrl}/countries/${slug}${segment ? '/' + segment : ''}`,
    ]),
  );
}

export function buildRegionalMetadata(profile: StaticSeoProfile, country: CountryPage, segment?: string, name?: string): Metadata {
  const market = marketInfo(country.slug);
  const topic = segment ? topics[segment] : undefined;
  const metadata = buildSeoMetadata({
    ...profile,
    ...(topic && name ? { description: `${name} in ${country.country}. ${topic.meta} ${market.short}` } : {
      description: `Fencing supplier for ${country.country}: chain link, welded mesh, PVC hoarding and security fencing. ${market.short}`,
    }),
  });
  // The organisation and physical contact address remain UAE-based. Do not give
  // every regional page a misleading UAE geo.region/geo.placename meta tag.
  const other = { ...metadata.other };
  other['geo.region'] = regionalLocales[country.slug as MarketSlug].split('-')[1];
  other['geo.placename'] = country.country;
  return {
    ...metadata,
    alternates: { canonical: `${siteUrl}${profile.path}`, languages: regionalAlternates(segment) },
    other,
  };
}
