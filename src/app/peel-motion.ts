export type PeelPoint = { x: number; y: number };

export function restingCorner(width: number): PeelPoint {
  const scale = Math.max(.56, Math.min(1, width / 720));
  return { x: 73 * scale, y: 90 * scale };
}

const knee = .87;
const softness = 1 - knee;

const fullLift = 720;
const maxProjectionLoss = .125;

function reflectedDepth(distance: number) {
  return distance * (.5 + maxProjectionLoss * Math.min(1, distance / fullLift));
}

function radiusAtDepth(depth: number) {
  if (depth >= reflectedDepth(fullLift)) return depth / (.5 + maxProjectionLoss);
  // Invert the quadratic through the lift ramp without subtracting close values.
  return 2 * depth / (.5 + Math.sqrt(.25 + 4 * maxProjectionLoss * depth / fullLift));
}

function axis(point: PeelPoint, limits: PeelPoint) {
  const angle = Math.max(.26, Math.min(1.31, Math.atan2(Math.max(1, point.y), Math.max(1, point.x))));
  const x = Math.cos(angle);
  const y = Math.sin(angle);
  return { x, y, maximum: radiusAtDepth(Math.min(limits.x * x, limits.y * y)) };
}

export function keyboardPull(limits: PeelPoint) {
  const x = 1 / limits.x;
  const y = 1 / limits.y;
  const length = Math.hypot(x, y);
  const radius = radiusAtDepth(.99 / length);
  return { x: radius * x / length, y: radius * y / length };
}

export function constrainPull(point: PeelPoint, limits: PeelPoint, mode: "pull" | "inverse" | "limit") {
  const direction = axis(point, limits);
  const ratio = Math.hypot(Math.max(1, point.x), Math.max(1, point.y)) / direction.maximum;
  let length = ratio;
  if (mode === "limit") length = Math.min(ratio, 1);
  else if (ratio > knee) {
    // The slope fades to zero at a finite stop so a re-grab can pull back immediately.
    const t = Math.min(1, (ratio - knee) / (2 * softness));
    length = mode === "inverse"
      ? knee + 2 * softness * (1 - Math.sqrt(Math.max(0, (1 - ratio) / softness)))
      : knee + softness * t * (2 - t);
  }
  const distance = Math.max(8, length * direction.maximum);
  return { x: direction.x * distance, y: direction.y * distance };
}

function curveEdge(from: PeelPoint, to: PeelPoint, normal: PeelPoint, bend: number) {
  const mid = {
    x: (from.x + to.x) / 2 + normal.x * bend,
    y: (from.y + to.y) / 2 + normal.y * bend,
  };
  return `Q ${mid.x} ${mid.y} ${to.x} ${to.y}`;
}

export function foldGeometry(point: PeelPoint, limits: PeelPoint, speed: PeelPoint) {
  const tip = constrainPull(point, limits, "limit");
  const radius = Math.hypot(tip.x, tip.y);
  const normal = { x: tip.x / radius, y: tip.y / radius };
  // The bisector uses the reflected, flat corner. Lifting the page shortens
  // the visible corner along the normal, so it can stay attached to the pointer.
  const depth = reflectedDepth(radius);
  const origin = { x: normal.x * depth, y: normal.y * depth };
  const top = { x: depth / normal.x, y: 0 };
  const left = { x: 0, y: depth / normal.y };
  const lift = Math.min(1, radius / fullLift);
  // Speed changes the bow of the free edges, never the axis or the contact points.
  const follow = Math.max(-2, Math.min(2, (speed.x * normal.x + speed.y * normal.y) / 420));
  const bend = .75 + lift * (8 + follow);
  const shadowOffset = 3 + lift * 21;
  const shadowTip = { x: tip.x + normal.x * shadowOffset, y: tip.y + normal.y * shadowOffset };
  const crease = `M ${top.x} 0 L 0 ${left.y}`;

  return {
    tip,
    origin,
    normal,
    lift,
    crease,
    opening: `M 0 0 H ${top.x} L 0 ${left.y} Z`,
    sheet: `${crease} ${curveEdge(left, tip, normal, bend)} ${curveEdge(tip, top, normal, bend * .68)} Z`,
    shadow: `${crease} ${curveEdge(left, shadowTip, normal, bend)} ${curveEdge(shadowTip, top, normal, bend * .68)} Z`,
  };
}

// Exact solution of an underdamped spring, in pixels and seconds.
export function spring(from: number, target: number, velocity: number, seconds: number, rate: number, damping: number) {
  const decay = rate * damping;
  const frequency = rate * Math.sqrt(1 - damping * damping);
  const displacement = from - target;
  const sinWeight = (velocity + decay * displacement) / frequency;
  const sin = Math.sin(frequency * seconds);
  const cos = Math.cos(frequency * seconds);
  const envelope = Math.exp(-decay * seconds);
  const wave = displacement * cos + sinWeight * sin;
  return {
    position: target + envelope * wave,
    velocity: envelope * (frequency * (sinWeight * cos - displacement * sin) - decay * wave),
  };
}
