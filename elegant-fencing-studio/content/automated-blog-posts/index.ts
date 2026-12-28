// Import one JSON file per automated article and append it to this array.
// All records still pass through the normal blog sanitisation and SEO pipeline.
import fencingBoqUae from './fencing-boq-quantity-takeoff-uae.json';

import stormwaterKsa from './stormwater-basin-fencing-saudi-arabia.json';
import equipmentUae from './mechanical-equipment-compound-fencing-uae.json';

import basePlatesKsa from './fence-base-plates-existing-concrete-saudi-arabia.json';

import pvcHoardingUae from './pvc-hoarding-relocation-phased-construction-uae.json';

const automatedBlogPosts: Record<string, unknown>[] = [fencingBoqUae, stormwaterKsa, equipmentUae, basePlatesKsa, pvcHoardingUae];
export default automatedBlogPosts;
