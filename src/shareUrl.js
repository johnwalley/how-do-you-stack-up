const SITE_URL = 'https://how-do-you-stack-up.mulberryhousesoftware.com/';

// The live site's address, opening on the given club if there is one.
export const shareUrl = club => {
  const url = new URL(SITE_URL);
  if (club) url.searchParams.set('club', club.slug);
  return url.href;
};
