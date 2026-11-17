// Reading time placeholder. The build hook in astro.config.mjs replaces each token
// with "N min read", counted from the rendered article text of that page.
export const rt = (path: string) => `@@RT:${path}@@`;
