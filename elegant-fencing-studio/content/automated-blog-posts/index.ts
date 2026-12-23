// Import one JSON file per automated article and append it to this array.
// All records still pass through the normal blog sanitisation and SEO pipeline.
import fencingBoqUae from './fencing-boq-quantity-takeoff-uae.json';

import stormwaterKsa from './stormwater-basin-fencing-saudi-arabia.json';
import equipmentUae from './mechanical-equipment-compound-fencing-uae.json';

const automatedBlogPosts: Record<string, unknown>[] = [fencingBoqUae, stormwaterKsa, equipmentUae];
export default automatedBlogPosts;
