"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { gsap, media } from "@/lib/gsap";
import { WalkRig } from "@/animation/walkRig";
import { LOOP, buildStoryline, createCast, idleWorld, setTableau, stageTimes, type Cast, type SceneLayout } from "@/animation/storyline";

const DEPTHS: Record<string, [number, number]> = { sky: [-5, 10], far: [-20, 34], mid: [-12, 20], near: [-6, 0], front: [9, 0] };

/** Runs the scene: story timeline, walk rigs, light, parallax, hover/tap and visibility. */
export function useStorefrontScene(root: RefObject<HTMLElement | null>, layout: SceneLayout) {
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia(media.reduced).matches;
    const world = idleWorld();
    const cast: Cast = createCast(layout);
    if (reduced) setTableau(world, cast, layout);

    const rigs = (Object.keys(cast) as (keyof Cast)[]).flatMap((id) => {
      const node = el.querySelector<SVGGElement>(`[data-actor="${id}"]`);
      return node ? [new WalkRig(node, cast[id])] : [];
    });
    const lit = [...el.querySelectorAll<SVGGElement>("[data-world]")].map((node) => ({ node, key: node.dataset.world as string, last: "" }));
    const layers = [...el.querySelectorAll<SVGGElement>("[data-layer]")].map((node) => ({ node, d: DEPTHS[node.dataset.layer!] }));
    const progress = el.querySelector<HTMLElement>("[data-progress]");

    const tl = buildStoryline(gsap, world, cast, layout, setStage);
    timeline.current = tl;

    let time = 0;
    let storeHover = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const paint = (dt: number) => {
      time += dt;
      world.hover += (storeHover - world.hover) * (1 - Math.exp(-dt * 8));
      for (const l of lit) {
        const w = world as unknown as Record<string, number>;
        let attr = "opacity";
        let value: string;
        if (l.key === "leaf") {
          attr = "transform";
          value = `translate(845 0) skewY(${(world.door * 9).toFixed(2)}) scale(${(1 - world.door * 0.8).toFixed(3)} 1) translate(-845 0)`;
        } else if (l.key === "doorlight") value = Math.min(1, world.door * 1.6).toFixed(3);
        else if (l.key === "sign") value = Math.max(world.sign, world.hover).toFixed(3);
        else if (l.key === "windows") value = Math.min(1, Math.max(world.windows, world.hover) + world.flash * 0.1).toFixed(3);
        else if (l.key === "shopBubble") {
          const v = Math.max(world.shopBubble, world.hover);
          l.node.setAttribute("transform", `translate(800 282) scale(${Math.max(0.001, v).toFixed(3)})`);
          value = Math.min(1, v * 1.4).toFixed(3);
        } else value = (w[l.key] ?? 0).toFixed(3);
        if (value !== l.last) {
          l.node.setAttribute(attr, value);
          l.last = value;
        }
      }
      for (const r of rigs) r.render(dt, time);
    };

    paint(0);
    if (reduced) {
      // Two passes let eased joints settle into the still composition.
      for (let i = 0; i < 40; i++) paint(0.05);
      return () => void tl.kill();
    }

    const tick = (_t: number, delta: number) => {
      const dt = Math.min(0.05, delta / 1000);
      paint(dt);
      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 4));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 4));
      const box = el.getBoundingClientRect();
      const scroll = Math.max(-1, Math.min(1, (box.top + box.height / 2 - innerHeight / 2) / innerHeight));
      for (const { node, d } of layers)
        node.setAttribute("transform", `translate(${(pointer.x * d[0]).toFixed(2)} ${(pointer.y * d[0] * 0.35 + scroll * d[1]).toFixed(2)})`);
      progress?.style.setProperty("transform", `scaleX(${(tl.time() / LOOP).toFixed(4)})`);
    };

    let running = false;
    let started = false;
    const io = new IntersectionObserver(
      ([e]) => {
        const visible = e.intersectionRatio > 0.02;
        if (visible !== running) {
          running = visible;
          el.dataset.active = String(visible && !pausedRef.current);
          if (visible) gsap.ticker.add(tick);
          else gsap.ticker.remove(tick);
        }
        if (e.intersectionRatio > 0.5 || e.intersectionRect.height > innerHeight * 0.6) started = true;
        if (started && visible && !pausedRef.current) tl.play();
        else tl.pause();
      },
      { threshold: [0, 0.03, 0.25, 0.5, 0.52, 0.75, 1] },
    );
    io.observe(el);

    const hits = new Map<Element, WalkRig>();
    rigs.forEach((r, i) => {
      const node = el.querySelectorAll("[data-actor]")[i];
      if (node) hits.set(node, r);
    });
    let touchTimer = 0;
    const highlight = (target: EventTarget | null) => {
      const t = target instanceof Element ? target : null;
      const actor = t?.closest("[data-actor]") ?? null;
      hits.forEach((r, node) => (r.hoverTarget = node === actor ? 1 : 0));
      storeHover = t?.closest("[data-store]") ? 1 : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const b = el.getBoundingClientRect();
      pointer.tx = ((e.clientX - b.left) / b.width) * 2 - 1;
      pointer.ty = ((e.clientY - b.top) / b.height) * 2 - 1;
      highlight(e.target);
    };
    const leave = () => {
      pointer.tx = pointer.ty = 0;
      highlight(null);
    };
    const tap = (e: MouseEvent) => {
      highlight(e.target);
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => highlight(null), 2400);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("click", tap);

    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      window.clearTimeout(touchTimer);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", tap);
      gsap.killTweensOf(tl);
      tl.kill();
      timeline.current = null;
    };
  }, [root, layout]);

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    root.current?.setAttribute("data-active", String(!next));
    if (next) timeline.current?.pause();
    else timeline.current?.play();
  };

  /** Fast-forwards (never cuts) to a stage of the journey. */
  const goTo = (i: number) => {
    const tl = timeline.current;
    if (!tl) return;
    tl.pause();
    gsap.to(tl, {
      time: stageTimes[i] + 0.05,
      duration: 1,
      ease: "power2.inOut",
      overwrite: true,
      onComplete: () => {
        setStage(i);
        if (!pausedRef.current) tl.play();
      },
    });
  };

  return { stage, paused, togglePause, goTo };
}
