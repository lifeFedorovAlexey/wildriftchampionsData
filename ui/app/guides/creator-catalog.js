import { creators } from "./creator-opinions.js";

// These channels are hidden from the catalog, not removed from the source registry.
const hiddenAuthorIds = new Set([
  "griif", "lego", "wood", "carrot", "gorynych", "dowiero", "anlok", "hydro", "trak",
]);

export const catalogCreators = creators.filter(({ id }) => !hiddenAuthorIds.has(id));
