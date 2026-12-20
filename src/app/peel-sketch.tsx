const svgNS = "http://www.w3.org/2000/svg";

function vector<Tag extends keyof SVGElementTagNameMap>(tag: Tag, attrs: Record<string, string | number>) {
  const element = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, String(value));
  return element;
}

const portrait = [
  // Construction arcs, hair and the head silhouette.
  "M37 15 Q56 9 70 22 Q76 35 69 50 M28 28 Q24 45 33 56 M33 31 Q42 21 61 28 M49 18 Q47 33 49 54",
  "M31 39 Q23 27 32 21 Q38 10 52 16 Q62 11 67 19 L74 23 Q78 31 70 39 M33 30 Q35 19 51 20 Q62 16 70 28 M31 24 L42 18 L40 23 L55 17 L51 22 L64 19 M55 22 L63 23 L68 29 L70 35",
  "M34 32 Q30 39 33 49 Q36 57 44 63 Q50 67 56 63 Q66 56 68 46 L70 37 M32 42 Q27 37 28 46 Q30 51 34 51 M69 42 Q75 38 72 47 Q70 51 67 51",
  // A few features and quick collar and shoulder strokes.
  "M37 40 Q40 38 44 41 M55 40 Q59 37 64 40 M40 43 l1 .5 M59 43 l1 .4 M51 42 l-2 8 l4 0 M44 55 Q50 57 56 54",
  "M40 60 L40 69 L31 73 Q17 74 12 93 M60 60 L60 68 L69 73 Q83 76 90 94 M37 69 L45 79 L50 73 L56 80 L63 69 M16 88 Q22 77 33 76 M69 76 Q82 81 85 91 M24 84 L22 94 M77 85 L79 94",
  "M15 94 Q40 96 88 94 M43 12 L55 11 M24 53 L32 59 M71 61 L67 64 M9 89 L14 85 M86 81 L90 85",
];

const signature = "M3 30 7 5 Q13 13 23 30 L27 4 M42 18 Q38 11 32 21 Q29 29 35 29 Q40 27 43 17 L41 27 Q43 31 47 25 M48 28 L52 15 L51 22 Q58 12 60 17 L59 27 Q65 14 69 16 Q72 17 69 25 Q70 29 75 24 M89 17 Q86 12 81 17 Q74 24 79 29 Q85 29 90 17 L87 27 Q88 30 93 25 M94 28 L98 14 L96 24 Q104 13 107 17 L105 25 Q107 28 111 25 M124 31 L128 5 Q134 10 139 24 L151 5 L150 28 M155 23 Q165 22 166 16 Q163 12 158 17 Q151 27 158 29 Q163 30 170 24 M170 29 Q175 16 178 5 Q181 6 172 22 Q180 14 183 17 L181 25 Q183 29 188 24 M194 8 L189 22 Q187 29 191 29 Q196 27 199 22 M186 17 L199 15 M212 18 Q208 12 202 19 Q197 28 203 29 Q209 29 213 17 L211 26 Q211 30 217 25";

function box(bounds: DOMRect, weight = .65) {
  const { left: x, top: y, right, bottom } = bounds;
  return vector("path", {
    d: `M ${x + 1} ${y} Q ${(x + right) / 2} ${y - .8} ${right - .5} ${y + .6} L ${right} ${bottom - .8} Q ${(right + x) / 2} ${bottom + .9} ${x + .5} ${bottom} L ${x} ${y + 1.5} L ${x + 4} ${y - .5}`,
    "stroke-width": weight,
  });
}

function scribble(bounds: DOMRect, pressed: boolean) {
  const { left, width, height, top } = bounds;
  const base = top + height * .61;
  const paths = [];
  let along = 0;
  let stroke = 0;
  while (along < width - 2) {
    const size = Math.min(width - along, 9 + ((stroke * 17 + 5) % 43));
    let d = `M ${left + along} ${base + (stroke % 3 - 1) * .7}`;
    for (let step = 0; step < size; step += 5) {
      const end = Math.min(size, step + 5);
      const lift = (1.4 + ((stroke + step * 3) % 7) * .54) * (pressed ? 1.34 : .86);
      d += ` q ${(end - step) * .37} ${step % 3 === 0 ? -lift : lift * .36} ${end - step} ${step % 2 ? .7 : -.7}`;
    }
    paths.push(vector("path", { d, "stroke-width": pressed ? 1.12 : .76, opacity: .64 + (stroke % 4) * .1 }));
    along += size + 3 + stroke % 7;
    stroke++;
  }
  return paths;
}

function textLines(element: Element) {
  const lines: DOMRect[] = [];
  const range = document.createRange();
  range.selectNodeContents(element);
  for (const rect of range.getClientRects()) {
    if (rect.width <= 1 || rect.height <= 1) continue;
    const index = lines.findIndex(line => Math.abs(line.bottom - rect.bottom) < 4);
    if (index === -1) lines.push(rect);
    else {
      const match = lines[index];
      const left = Math.min(match.left, rect.left);
      const top = Math.min(match.top, rect.top);
      lines[index] = new DOMRect(left, top, Math.max(match.right, rect.right) - left, Math.max(match.bottom, rect.bottom) - top);
    }
  }
  return lines.sort((a, b) => a.top - b.top);
}

export function syncSketch(layer: HTMLDivElement, sources: readonly HTMLElement[], hero: HTMLElement) {
  const drawing = vector("svg", {
    width: "100%", height: "100%", fill: "none", stroke: "#615e58",
    "stroke-linecap": "round", "stroke-linejoin": "round",
  });
  const rule = (x: number, y: number, endX: number, endY: number, opacity = .55) =>
    vector("path", { d: `M ${x} ${y} Q ${(x + endX) / 2 + .7} ${(y + endY) / 2 - .5} ${endX} ${endY}`, opacity, "stroke-width": .72 });

  const find = (kind: string) => sources.find(node => node.dataset.peelSource === kind);
  const banner = find("banner");
  const navigation = find("nav")?.querySelector("nav");
  const rail = find("rail");
  const heroBounds = hero.getBoundingClientRect();

  if (rail) {
    const { left, right, top } = rail.getBoundingClientRect();
    const innerGuide = parseFloat(getComputedStyle(rail, "::before").left);
    for (const x of [left, right, left + innerGuide, right - innerGuide]) {
      if (Number.isFinite(x)) drawing.append(rule(x, top, x, heroBounds.bottom + 36, .46));
    }
  }
  if (banner) {
    drawing.append(box(banner.getBoundingClientRect(), .85));
    textLines(banner).forEach(line => drawing.append(...scribble(line, false)));
  }
  if (navigation) {
    drawing.append(box(navigation.getBoundingClientRect(), 1));
    navigation.querySelectorAll("a, button, kbd").forEach(item => {
      const bounds = item.getBoundingClientRect();
      if (bounds.width && bounds.height) drawing.append(box(bounds, item.tagName === "KBD" ? .55 : .8));
    });
  }

  const ticks = find("ruler")?.querySelectorAll("button");
  ticks?.forEach(tick => {
    const { left, top, height } = tick.getBoundingClientRect();
    if (!height) return;
    const ink = getComputedStyle(tick, "::before");
    const x = left + parseFloat(getComputedStyle(tick).paddingLeft);
    const y = top + height / 2;
    const mark = rule(x, y, x + parseFloat(ink.width), y + .25, .86);
    if (tick.hasAttribute("aria-current")) mark.setAttribute("stroke", "#a84d47");
    drawing.append(mark);
  });

  const portraitBounds = hero.querySelector("[data-home-portrait]");
  if (portraitBounds) {
    const { x, y, width, height } = portraitBounds.getBoundingClientRect();
    const figure = vector("svg", { x, y, width, height, viewBox: "0 0 100 100" });
    figure.append(...portrait.map((d, i) => vector("path", {
      d, "stroke-width": [.32, 1.05, .85, .83, .9, .45][i], opacity: [.38, .93, .97, .91, .92, .62][i],
    })));
    drawing.append(figure);
  }

  const name = hero.querySelector("h1");
  if (name) {
    const { x, y, width, height } = name.getBoundingClientRect();
    const lettering = vector("svg", { x, y, width, height, viewBox: "0 0 219 34", preserveAspectRatio: "none" });
    lettering.append(vector("path", { d: signature, "stroke-width": 1.65 }));
    drawing.append(lettering);

    const row = name.parentElement?.getBoundingClientRect();
    if (row) drawing.append(rule(row.left, row.top, row.right, row.top), rule(row.left, row.bottom, row.right, row.bottom));
  }
  hero.querySelectorAll("p, a").forEach(element => {
    textLines(element).forEach(line => drawing.append(...scribble(line, element === name?.nextElementSibling)));
    if (element instanceof HTMLAnchorElement) {
      const { left, top, right, height } = element.getBoundingClientRect();
      const underline = rule(left, top + height * .7, right, top + height * .7);
      underline.setAttribute("stroke-dasharray", "1.1 2.6");
      drawing.append(underline);
    }
  });
  layer.replaceChildren(drawing);
}
