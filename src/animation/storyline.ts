import type { gsap as Gsap } from "gsap";
import type { ActorState } from "./walkRig";

export const stages = ["Discovery", "Attention", "Enquiry", "Conversion"] as const;

export type SceneLayout = {
  viewBox: string;
  enterLeft: number;
  enterRight: number;
  stopA: number;
  stopB: number;
  ground: number;
  actorScale: number;
  bubbleScale: number;
  lamps: number[];
  tree: number;
};

/** Two real compositions, not one scaled down: compact brings people in front of the shop. */
export const layouts: Record<"wide" | "compact", SceneLayout> = {
  wide: {
    viewBox: "0 0 1600 860",
    enterLeft: -70,
    enterRight: 1670,
    stopA: 512,
    stopB: 1098,
    ground: 744,
    actorScale: 1,
    bubbleScale: 1,
    lamps: [168, 1432],
    tree: 356,
  },
  compact: {
    viewBox: "496 150 608 710",
    enterLeft: 430,
    enterRight: 1170,
    stopA: 598,
    stopB: 1000,
    ground: 754,
    actorScale: 1.12,
    bubbleScale: 1.18,
    lamps: [526, 1080],
    tree: 356,
  },
};

export const DOOR = { x: 892, y: 698 };

export type World = {
  sign: number;
  windows: number;
  env: number;
  door: number;
  shopBubble: number;
  flash: number;
  guest1: number;
  guest2: number;
  guest3: number;
  hover: number;
};

export type Cast = Record<"a" | "b" | "c" | "d", ActorState>;

export const idleWorld = (): World => ({
  sign: 0.22, windows: 0.3, env: 0, door: 0, shopBubble: 0, flash: 0, guest1: 0, guest2: 0, guest3: 0, hover: 0,
});

export function createCast(l: SceneLayout): Cast {
  const actor = (x: number, rest: 1 | -1): ActorState => ({
    x, y: l.ground, scale: l.actorScale, opacity: 1, bubble: 0, look: 0, search: 0, rest,
  });
  return {
    a: actor(l.enterLeft, 1),
    b: actor(l.enterRight, -1),
    c: actor(l.enterLeft, 1),
    d: actor(l.enterRight, -1),
  };
}

/** Reduced motion: the same tableau the original illustration showed, fully lit. */
export function setTableau(w: World, cast: Cast, l: SceneLayout) {
  Object.assign(w, { sign: 1, windows: 1, env: 1, door: 1, shopBubble: 1, guest1: 1, guest2: 1 });
  Object.assign(cast.a, { x: l.stopA, bubble: 1, look: 1 });
  Object.assign(cast.b, { x: l.stopB, bubble: 1 });
}

/** Sixteen seconds. Everyone starts off-screen and ends indoors, so the loop has no seam. */
export const stageTimes = [0, 3.7, 5.6, 8.2];
export const LOOP = 16.4;

export function buildStoryline(gsap: typeof Gsap, w: World, cast: Cast, l: SceneLayout, onStage: (i: number) => void) {
  const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "none" } });
  const { a, b, c, d } = cast;
  const pop = { ease: "back.out(1.9)", duration: 0.65 };
  const gone = { ease: "power2.in", duration: 0.35 };

  const enterShop = (who: ActorState, at: number, seat: "guest1" | "guest2" | "guest3") => {
    const s = l.actorScale;
    tl.to(who, { y: DOOR.y - 6, scale: s * 0.84, duration: 0.7 }, at)
      .to(who, { opacity: 0, duration: 0.35 }, at + 0.4)
      .to(w, { [seat]: 1, duration: 0.8, ease: "power2.out" }, at + 0.7);
  };
  const toDoor = (who: ActorState, at: number, duration: number) =>
    tl.to(who, { x: DOOR.x, duration }, at)
      .to(who, { y: DOOR.y + 12, scale: l.actorScale * 0.92, duration: duration * 0.6 }, at + duration * 0.4);

  stageTimes.forEach((t, i) => tl.call(onStage, [i], Math.max(t, 0.01)));

  // 1. Discovery
  tl.to(a, { x: l.stopA, duration: 3.5, ease: "sine.out" }, 0)
    .to(a, { search: 1, ...pop }, 1.1)
    .to(a, { search: 0, ...gone }, 2.9)
    .to(a, { look: 1, duration: 0.5, ease: "power2.out" }, 2.95)
    .to(a, { bubble: 1, ...pop }, 3.2)
    .to(a, { bubble: 0, ...gone }, 6);

  // 2. Attention
  tl.to(w, { sign: 1, duration: 0.9, ease: "power2.out" }, 3.7)
    .to(w, { windows: 1, duration: 1.6, ease: "sine.inOut" }, 3.9)
    .to(w, { env: 1, duration: 2.4, ease: "sine.inOut" }, 3.9)
    .to(b, { x: l.stopB, duration: 3.5, ease: "sine.out" }, 2.2);

  // 3. Enquiry
  tl.to(b, { bubble: 1, ...pop }, 5.75).to(b, { bubble: 0, ...gone }, 8.5);

  // 4. Conversion
  tl.to(w, { door: 1, duration: 0.95, ease: "power2.inOut" }, 8)
    .to(w, { shopBubble: 1, ...pop }, 8.3);
  toDoor(b, 9, 1.65);
  enterShop(b, 10.65, "guest1");
  tl.to(w, { flash: 1, duration: 0.55, ease: "power2.out" }, 11.05)
    .to(w, { flash: 0, duration: 1.7, ease: "power2.inOut" }, 11.6)
    .to(w, { shopBubble: 0, ...gone }, 11.9);

  // 5. Growth
  toDoor(a, 9.9, 2.6);
  enterShop(a, 12.5, "guest2");
  toDoor(d, 9.1, 4.6);
  enterShop(d, 13.7, "guest3");
  toDoor(c, 8.8, 5.7);
  enterShop(c, 14.5, "guest3");

  // Dusk settles back to exactly where the loop began
  tl.to(w, { door: 0, duration: 0.8, ease: "power2.inOut" }, 15.1)
    .to(w, { guest1: 0, guest2: 0, guest3: 0, duration: 1.1, ease: "sine.inOut" }, 15.3)
    .to(w, { sign: 0.22, windows: 0.3, env: 0, duration: 1.4, ease: "sine.inOut" }, 15);

  return tl;
}
