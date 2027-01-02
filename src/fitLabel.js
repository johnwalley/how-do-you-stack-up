// Gap left between a label and the edge of the chart, and the shortest
// connector allowed when there isn't room for the preferred one.
const EDGE = 8;
const MIN_OFFSET = 24;

// Narrowest column of text worth wrapping into before changing sides.
const MIN_WRAP = 100;

// Chooses how far to the side of a point its label sits (dx) and the width its
// text wraps at, so the label stays on screen. The label goes on the side that
// dx points to, and moves to the other side only if there is too little room.
export function fitLabel({ x, dx, textWidth, maxWrap, width }) {
  const room = side => (side > 0 ? width - x : x) - EDGE;
  const wanted = Math.min(textWidth, maxWrap);
  const minOffset = Math.min(Math.abs(dx), MIN_OFFSET);

  let side = Math.sign(dx) || 1;
  if (
    room(side) - minOffset < Math.min(wanted, MIN_WRAP) &&
    room(-side) > room(side)
  ) {
    side = -side;
  }

  const offset = Math.max(
    minOffset,
    Math.min(Math.abs(dx), room(side) - wanted)
  );

  return { dx: side * offset, wrap: Math.min(maxWrap, room(side) - offset) };
}

// How far to move a label up or down to bring it inside the chart.
export function nudgeIntoView(top, bottom, height) {
  if (top < 0) return -top;
  if (bottom > height) return Math.max(height - bottom, -top);
  return 0;
}
