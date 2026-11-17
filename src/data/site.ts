// Single source of truth for site identity. Edit here, nowhere else.
export const site = {
  name: 'ProDentim Review',
  tagline: 'Independent ProDentim research',
  url: 'https://prodentum.com',
  // Honest editorial identity: no invented people or credentials.
  editorName: 'ProDentim Review Editorial Team',
  // LAUNCH BLOCKER: set a monitored address. qa.mjs fails while this is empty.
  contactEmail: '',
  // Optional. Leave empty to ship with no analytics script. Format G-XXXXXXXXXX.
  ga4Id: '',
  launched: false, // flip to true only after written affiliate approval (see qa.mjs)
};
