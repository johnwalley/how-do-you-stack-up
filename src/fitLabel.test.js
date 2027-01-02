import { fitLabel, nudgeIntoView } from './fitLabel';

const fit = options =>
  fitLabel({ x: 200, dx: 78, textWidth: 100, maxWrap: 180, width: 1280, ...options });

it('keeps the preferred position when the label fits', () => {
  expect(fit()).toEqual({ dx: 78, wrap: 180 });
});

it('moves the label closer when it would run off the edge', () => {
  const { dx, wrap } = fit({ textWidth: 130, width: 390 });
  expect(dx).toBe(52);
  expect(wrap).toBeGreaterThanOrEqual(130);
});

it('uses the other side when that has more room', () => {
  expect(fit({ x: 360, textWidth: 150, width: 390 }).dx).toBeLessThan(0);
});

it('never places a label past either edge', () => {
  for (let x = 40; x <= 370; x += 10) {
    for (const textWidth of [50, 150, 900]) {
      for (const sign of [-1, 1]) {
        const { dx, wrap } = fit({ x, dx: sign * 78, textWidth, width: 390 });
        const near = x + dx;
        const far = near + Math.sign(dx) * Math.min(textWidth, wrap);
        expect(Math.min(near, far)).toBeGreaterThanOrEqual(0);
        expect(Math.max(near, far)).toBeLessThanOrEqual(390);
      }
    }
  }
});

it('nudges a label back inside the chart vertically', () => {
  expect(nudgeIntoView(-12, 30, 500)).toBe(12);
  expect(nudgeIntoView(480, 520, 500)).toBe(-20);
  expect(nudgeIntoView(100, 140, 500)).toBe(0);
});
