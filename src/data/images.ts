// Responsive sources for the bottle render, shared by the <img> and its preload so they always match.
export const heroSrcset = '/vendor/product-hero-480.webp 480w, /vendor/product-hero-640.webp 640w, /vendor/product-hero.webp 900w';
// Article pages show the hero image 5rem tall on phones, so about 80px to 105px wide.
export const heroSizes = '(max-width:40rem) 105px, 464px';
export const packSrcset = (n: 3 | 6) => `/vendor/pack-${n}-bottles-380.webp 380w, /vendor/pack-${n}-bottles.webp ${n === 3 ? 700 : 800}w`;
// The home page shows the bottle smaller on phones (9.5rem tall, about 178px wide).
export const homeHeroSizes = '(max-width:48rem) 178px, 479px';
