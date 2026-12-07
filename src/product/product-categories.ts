/** Product categories, stored as these keys; the web app translates them. */
export const PRODUCT_CATEGORIES = [
  'SKIN_CARE',
  'BODY_CARE',
  'DERMATOLOGICAL_CARE',
  'HYGIENE',
  'FOOD_SUPPLEMENTS',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
