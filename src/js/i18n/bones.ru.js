/**
 * Bone-in cuts in Russian names: [name pattern, share of meat in the weight with the bone].
 * A meal item of such a product can be marked "with bone": its weight is then counted times the share.
 * Shares are approximate (USDA refuse for chicken, duck, ribs; reference tables for the rest).
 */
export const BONE_SHARE = [
  [/куриное бедро/, 0.8],               // shashlik ("из куриного бедра") is boneless
  [/куриная голень/, 0.7],
  [/куриные крылья/, 0.55],
  [/^курица целиком|^курица-гриль/, 0.7],
  [/утиные ножки/, 0.7],
  [/^утка целиком/, 0.72],
  [/индейка, бедро/, 0.8],
  [/свиные р[её]брышки/, 0.72],
  [/свиная рулька/, 0.7],
  [/говяжьи р[её]бра/, 0.65],
  [/бараньи р[её]брышки/, 0.7],
  [/каре ягн[её]нка/, 0.75],
  [/t-bone/, 0.85],
];
