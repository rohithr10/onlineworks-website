/**
 * Procedural walking. Leg angles come from distance travelled, so feet plant on the
 * pavement at any speed and characters settle into a natural stand when they stop.
 */
export type ActorState = {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  bubble: number;
  /** 0 = looking at phone, 1 = looking up */
  look: number;
  /** search pill above the phone */
  search: number;
  /** direction to face while standing */
  rest: 1 | -1;
};

type Internals = { phase: number; amp: number; face: number; hover: number; px: number; py: number };
type Parts = Record<string, SVGElement | null>;

const STRIDE = 112;
const names = ["body", "torso", "thighF", "shinF", "thighB", "shinB", "armF", "foreF", "armB", "foreB", "head", "bubble", "search"];

export class WalkRig {
  hoverTarget = 0;
  private parts: Parts = {};
  private i: Internals;
  private phone: boolean;

  constructor(
    private el: SVGGElement,
    public state: ActorState,
  ) {
    for (const n of names) this.parts[n] = el.querySelector(`[data-part="${n}"]`);
    this.phone = el.dataset.phone === "true";
    this.i = { phase: 0, amp: 0, face: state.rest, hover: 0, px: state.x, py: state.y };
  }

  render(dt: number, time: number) {
    const { state: s, i, parts: p } = this;
    const dx = s.x - i.px;
    const dist = Math.hypot(dx, s.y - i.py);
    i.px = s.x;
    i.py = s.y;

    const jumped = dist > 160;
    const speed = jumped || dt <= 0 ? 0 : dist / dt;
    if (!jumped) i.phase += (dist / (STRIDE * s.scale)) * Math.PI * 2;
    const ease = 1 - Math.exp(-dt * 9);
    i.amp += (Math.min(1, speed / 75) - i.amp) * ease;
    const dir = Math.abs(dx) > 0.05 && !jumped ? Math.sign(dx) : i.amp < 0.15 ? s.rest : Math.sign(i.face) || 1;
    i.face += (dir - i.face) * ease;
    i.hover += (this.hoverTarget - i.hover) * (1 - Math.exp(-dt * 11));

    const a = i.amp;
    const sin = Math.sin(i.phase);
    const cos = Math.cos(i.phase);
    const breathe = Math.sin(time * 1.9 + s.scale * 40) * 0.7 * (1 - a);
    const rot = (n: string, deg: number) => {
      const el = p[n];
      if (el) el.setAttribute("transform", `translate(${el.dataset.at}) rotate(${deg.toFixed(2)})`);
    };

    this.el.setAttribute("transform", `translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${s.scale.toFixed(3)})`);
    this.el.setAttribute("opacity", s.opacity.toFixed(3));
    p.body?.setAttribute("transform", `scale(${i.face.toFixed(3)} 1) translate(0 ${(sin * sin * 5.4 * a).toFixed(2)})`);
    p.torso?.setAttribute("transform", `translate(0 ${breathe.toFixed(2)}) rotate(${(3 * a).toFixed(2)} 0 -70)`);

    rot("thighF", -24 * sin * a - 1);
    rot("shinF", (4 + 44 * Math.max(0, cos)) * a + 1);
    rot("thighB", 24 * sin * a + 2);
    rot("shinB", (4 + 44 * Math.max(0, -cos)) * a + 1);
    rot("armB", -20 * sin * a - 2);
    rot("foreB", -14 * a - 5);
    if (this.phone) {
      rot("armF", -22 + 30 * s.look + 5 * sin * a);
      rot("foreF", -98 + 62 * s.look);
      rot("head", 15 - 21 * s.look);
    } else {
      rot("armF", 20 * sin * a + 2);
      rot("foreF", -16 * a - 6);
      rot("head", -3 * (1 - a) + Math.sin(time * 0.8) * 1.2);
    }

    const pop = (el: SVGElement | null, v: number) => {
      if (!el) return;
      el.setAttribute("transform", `translate(${el.dataset.at}) scale(${Math.max(0.001, v).toFixed(3)})`);
      el.setAttribute("opacity", Math.min(1, Math.max(0, v * 1.4)).toFixed(3));
    };
    pop(p.bubble, Math.max(s.bubble, i.hover));
    pop(p.search, s.search);
  }
}

