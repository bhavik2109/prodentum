export interface VendorTestimonial {
  name: string;
  avatar: string;
  location: string;
  headline: string;
  quote: string;
  stars: number;
  label: string;
}

/**
 * Customer testimonials shown on the vendor's sales page, read 4 December 2026
 * (captured in research/vendor-testimonials/). These are seller-supplied
 * statements and cannot be independently verified.
 */
export const vendorTestimonialsCheckedLabel = '4 December 2026';

export const vendorTestimonials: VendorTestimonial[] = [
  {
    name: 'Sam Perkin',
    avatar: 'testimonial-sam-perkin.webp',
    location: 'Dallas, USA',
    headline: 'Sam Perkin is enjoying better oral health...',
    quote:
      "I've always taken such good care of my teeth but it always felt like I wasn't doing enough. Now, for the first time in decades, my teeth feel amazing.",
    stars: 5,
    label: 'Verified Purchase',
  },
  {
    name: 'Portia Thompson',
    avatar: 'testimonial-portia-thompson.webp',
    location: 'Florida, USA',
    headline: 'Portia Thompson loves her fresh breath...',
    quote:
      "It's just unbelievable how much I like ProDentim. I'm so glad my dentist recommended it to me!",
    stars: 5,
    label: 'Verified Purchase',
  },
  {
    name: 'Theo Franklin',
    avatar: 'testimonial-theo-franklin.webp',
    location: 'Chicago, USA',
    headline: "Theo Franklin doesn't spend fortunes on dentists...",
    quote:
      'My gums have never looked better. It feels so good to not have to worry about my teeth. I simply love it!',
    stars: 5,
    label: 'Verified Purchase',
  },
];
