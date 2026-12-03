// Single source of truth for site identity. Edit here, nowhere else.
export const site = {
  name: 'ProDentim Review',
  tagline: 'ProDentim research',
  url: 'https://us-prodentimofficial.com',
  // Honest editorial identity: no invented people or credentials.
  editorName: 'ProDentim Review Editorial Team',
  // LAUNCH BLOCKER: set a monitored address. qa.mjs fails while this is empty.
  contactEmail: 'contact@prodentim-product.com',
  // Optional. Leave empty to ship with no analytics script. Format G-XXXXXXXXXX.
  ga4Id: '',
  launched: false, // flip to true only after written affiliate approval (see qa.mjs)
};
