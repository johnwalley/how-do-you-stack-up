import { shareUrl } from './shareUrl';

const SITE = 'https://how-do-you-stack-up.mulberryhousesoftware.com/';

it('links to the site when no club is chosen', () => {
  expect(shareUrl(null)).toBe(SITE);
});

it('links to the chosen club', () => {
  expect(shareUrl({ slug: 'city-of-cambridge' })).toBe(
    `${SITE}?club=city-of-cambridge`
  );
});
