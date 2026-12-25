"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
} from "@phosphor-icons/react";

import { MonsterRarity, HomeMonster } from "@/app/types";
import { hiddenMonsterNames } from "@/lib/degamonData";
import { DegamonButton } from "../ui/degamon-button";
import { ElementBadge, type ElementKey } from "../ui/degamon-badge";
import HoloCard from "./holo-card";
import NoMonsterFound from "./no-monster-found";

const DURATION = 0.9;
const EASE = "power3.inOut";
const VISIBLE = 2; // cards shown on each side of the active one
const RENDERED = VISIBLE + 1; // one extra (hidden) so cards fade in/out
const TOTAL_RELEASE = 20;
// Saturasi kartu di belakang (Figma: lapisan 1 = 0%, 2 = -50%, 3 = -100%).
// Kartu depan sengaja tanpa filter: filter meratakan efek 3D saat kartu ditekan.
const LAYER_SATURATION = ["", "[filter:saturate(0.5)]", "[filter:saturate(0)]"];

type Pose = {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotation: number;
  opacity: number;
  zIndex: number;
};

/** Pose of a card at signed distance `d` from the active card. */
// Values measured from the Figma "Card Slider" frame (card 289x400): the cards behind
// peek out ~30px from the front card, are smaller, tilted 4deg and sit slightly lower.
const STACK_X = [0, 38, 66, 90];
const STACK_Y = [0, 15, 20, 24];
const STACK_SCALE = [1, 0.875, 0.75, 0.65];
const STACK_BASE_SPREAD = 38;
// Figma sm: stack is 198x274 (card 0.685x of 289x400); peeks measured at ~20/33px.
const COMPACT_SPREAD = 32;
const COMPACT_Y_SCALE = 274 / 400;

function poseFor(d: number, spread: number, yScale: number): Pose {
  const a = Math.min(Math.abs(d), RENDERED);
  const sign = Math.sign(d);
  return {
    x: sign * STACK_X[a] * (spread / STACK_BASE_SPREAD),
    y: STACK_Y[a] * yScale,
    z: 0,
    scale: STACK_SCALE[a],
    rotation: sign * 4 * Math.min(a, 1),
    opacity: a > VISIBLE ? 0 : 1,
    zIndex: 10 - a,
  };
}

function circularOffset(i: number, current: number, n: number) {
  let d = (((i - current) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

function sortMonsters(monsters: HomeMonster[]) {
  const hidden: HomeMonster[] = [];
  const visible = monsters.filter((m) => {
    if (!hiddenMonsterNames.includes(m.name)) return true;
    hidden.push(m);
    return false;
  });
  return [
    ...hidden,
    ...visible.toSorted((a, b) => parseInt(a.number) - parseInt(b.number)),
  ];
}

/** Teks bantu di bawah tumpukan; `position` mulai dari 1. */
function getSwipeHint(position: number, total: number) {
  if (position >= total)
    return "Kamu sudah menemukan semuanya! Mau lihat detail favoritmu?";
  if (position === 1) return "Geser untuk temukan monster berikutnya";
  if (position === total - 1) return "Tinggal satu lagi!";
  return `Masih ada ${total - position} lagi yang bersembunyi`;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function DecorativeButton({
  direction,
  onClick,
  disabled,
  side,
}: {
  side: string;
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
}) {
  const Icon = direction === "prev" ? CaretLeftIcon : CaretRightIcon;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Kartu sebelumnya" : "Kartu berikutnya"}
      className={`group absolute ${side} top-1/2 z-20 -translate-y-1/2 md:static md:translate-y-0 size-10 shrink-0 cursor-pointer text-white flex items-center justify-center drop-shadow-[0_0_5px_#0000004d] active:scale-95 disabled:cursor-default`}>
      {/* Bentuk Figma "Btn-DecorativeStyle": sudut kanan atas & kiri bawah terpotong. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="absolute inset-0 size-full fill-red-500 transition-colors group-hover:fill-red-600">
        <path d="M0 2C0 .895.895 0 2 0H32.505C33.035 0 33.544.211 33.919.586L39.414 6.081C39.789 6.456 40 6.965 40 7.495V38C40 39.105 39.105 40 38 40H7.495C6.965 40 6.456 39.789 6.081 39.414L.586 33.919C.211 33.544 0 33.035 0 32.505V2Z" />
      </svg>
      <Icon size={20} weight="bold" className="relative" />
    </button>
  );
}

function DetailCard({
  monster,
  dir,
  rootRef,
}: {
  monster: HomeMonster;
  /** 0 = opened from the stack, 1 = came from the next card, -1 = from the previous card. */
  dir: number;
  rootRef: React.RefObject<HTMLDivElement | null>;
}) {
  const releaseNo = `${monster.number.padStart(2, "0")}/${TOTAL_RELEASE}`;
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(imgRef.current, {
        x: dir * 90,
        y: dir === 0 ? 30 : 0,
        rotationY: dir === 0 ? -28 : -dir * 28,
        scale: dir === 0 ? 0.8 : 0.92,
        opacity: 0,
        transformPerspective: 1000,
        duration: 0.7,
      });
      if (textRef.current) {
        tl.from(
          textRef.current.children,
          { y: 24, opacity: 0, duration: 0.5, stagger: 0.1 },
          "-=0.45",
        );
      }
    }, rootRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      className="detail-card w-full max-w-[300px] md:max-w-none bg-[#f8f9fa] border border-neutral-200 rounded-[18px] p-[24px] flex flex-col md:flex-row items-center gap-[32px] md:gap-[clamp(32px,5.2vw,50px)] shadow-[0_1px_3px_#0000001a,0_1px_2px_#0000000f]">
      <div ref={imgRef} className="shrink-0 w-full md:w-[clamp(230px,30vw,289px)]">
        <HoloCard
          src={monster.cardImage ?? ""}
          rarity={monster.rarity as MonsterRarity}
          width={289}
          height={400}
          alt={monster.name}
          sizes="289px"
          className="w-full h-auto"
          contentClassName="rounded-[8px] shadow-[0_0_20px_#1a1a1a33]"
        />
      </div>
      <div
        ref={textRef}
        className="flex flex-col justify-center gap-[32px] min-w-0 flex-1 w-full">
        <div className="flex flex-col gap-[16px]">
          <h3 className="font-sans-paragraph font-bold text-[30px] leading-[38px] text-black">
            {monster.name}
          </h3>
          <div className="flex flex-col gap-[6px] font-sans-paragraph text-base leading-6 text-black">
            <p className="font-bold">Deskripsi Singkat</p>
            <p>{monster.description || "-"}</p>
          </div>
          <div className="flex gap-[10px]">
            <div className="flex-1 flex flex-col gap-[6px]">
              <p className="font-sans-paragraph font-bold text-base leading-6 text-black">
                Elemen
              </p>
              <div className="flex flex-wrap gap-[6px]">
                <ElementBadge element={monster.element.name as ElementKey} />
                {monster.additionalElement && (
                  <ElementBadge
                    element={monster.additionalElement.name as ElementKey}
                  />
                )}
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-[6px] font-sans-paragraph text-base leading-6 text-black">
              <p className="font-bold">Wilayah</p>
              <p>{monster.region || "-"}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap md:grid md:grid-cols-3 gap-[10px] font-label text-xs leading-4 uppercase text-black whitespace-nowrap md:whitespace-normal">
          <p>Kreator: {monster.creator.name}</p>
          <p>Illustrator: {monster.illustrator.name}</p>
          <p>Nomor Rilis: {releaseNo}</p>
        </div>
      </div>
    </div>
  );
}

export default function StackedCardCarousel({
  monsters,
}: {
  monsters: HomeMonster[];
}) {
  const list = useRef(sortMonsters(monsters)).current;
  const n = list.length;
  const [current, setCurrent] = useState(0);
  const [showDetail, setShowDetail] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardEls = useRef(new Map<string, HTMLDivElement>());
  const prevCurrent = useRef(0);
  const locked = useRef(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const detailDir = useRef(0);
  const wasDetail = useRef(false);
  const [compact, setCompact] = useState(false);

  // Figma sm (<768px) uses a smaller 198x274 stack with tighter offsets.
  useEffect(() => {
    const update = () => setCompact(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const spread = compact ? COMPACT_SPREAD : STACK_BASE_SPREAD;
  const yScale = compact ? COMPACT_Y_SCALE : 1;

  const offsets = Array.from({ length: RENDERED * 2 + 1 }, (_, k) => k - RENDERED);
  const visible = n === 0 ? [] : offsets.map((d) => (((current + d) % n) + n) % n);
  // dedupe when n is small
  const uniqueIdx = Array.from(new Set(visible));

  // Animate every rendered card to its pose whenever the active index changes.
  useLayoutEffect(() => {
    if (showDetail || n === 0) return;
    const reduce = prefersReducedMotion();
    const targets: gsap.core.Animation[] = [];
    locked.current = true;
    uniqueIdx.forEach((i) => {
      const el = cardEls.current.get(list[i].id.toString());
      if (!el) return;
      const d = circularOffset(i, current, n);
      const pose = poseFor(d, spread, yScale);
      const prevD = circularOffset(i, prevCurrent.current, n);
      const wrapped = Math.abs(d - prevD) > 1;
      const isNew = !el.dataset.ready;
      if (isNew || wrapped || reduce) {
        gsap.set(el, pose);
        el.dataset.ready = "1";
        return;
      }
      const { zIndex, ...motion } = pose;
      if (prevD === 0 && d !== 0) {
        // The card that just left the front stays on top while it swings out to its side,
        // and only drops behind the stack once it has cleared the incoming card.
        const sign = Math.sign(d);
        gsap.set(el, { zIndex: 11 });
        const tl = gsap.timeline();
        tl.to(el, {
          x: sign * spread * 6,
          y: 0,
          z: -80,
          rotation: 0,
          rotationY: -sign * 38,
          scale: 0.96,
          duration: DURATION * 0.5,
          ease: "power2.out",
        })
          .set(el, { zIndex })
          .to(el, { ...motion, rotationY: 0, duration: DURATION * 0.5, ease: "power2.inOut" });
        targets.push(tl);
      } else {
        gsap.set(el, { zIndex });
        targets.push(
          gsap.to(el, {
            ...motion,
            rotationY: 0,
            duration: DURATION * 0.9,
            delay: DURATION * 0.1,
            ease: EASE,
            overwrite: true,
          }),
        );
      }
    });
    prevCurrent.current = current;
    if (targets.length === 0) {
      locked.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      locked.current = false;
    }, DURATION * 1000);
    return () => {
      window.clearTimeout(timer);
      locked.current = false;
      targets.forEach((t) => t.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, showDetail, spread, yScale, n]);

  const go = useCallback(
    (delta: number) => {
      if (n === 0 || locked.current) return;
      locked.current = true; // released when the transition finishes
      setCurrent((c) => (((c + delta) % n) + n) % n);
    },
    [n],
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  // Swipe / drag anywhere on the card area to change card. Listeners live on window so the
  // gesture still ends correctly when the pointer leaves the stage.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const state = { x: e.clientX, moved: false };
    drag.current = state;
    const onMove = (ev: PointerEvent) => {
      if (Math.abs(ev.clientX - state.x) > 8) state.moved = true;
    };
    const finish = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      const dx = ev.clientX - state.x;
      if (ev.type === "pointerup" && Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      // keep `moved` readable for the click that follows pointerup
      window.setTimeout(() => {
        if (drag.current === state) drag.current = null;
      }, 0);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  };

  // The stack eases back in when leaving the detail view.
  useLayoutEffect(() => {
    if (showDetail) {
      wasDetail.current = true;
      return;
    }
    if (!wasDetail.current || !stageRef.current || prefersReducedMotion()) return;
    wasDetail.current = false;
    const tween = gsap.from(stageRef.current, {
      opacity: 0,
      scale: 0.88,
      y: 24,
      duration: 0.6,
      ease: "power3.out",
    });
    return () => {
      tween.kill();
    };
  }, [showDetail]);

  const openDetail = () => {
    if (locked.current) return;
    detailDir.current = 0;
    setShowDetail(true);
  };

  const stepDetail = (delta: number) => {
    if (locked.current) return;
    locked.current = true;
    const apply = () => {
      detailDir.current = delta;
      setCurrent((c) => (((c + delta) % n) + n) % n);
      window.setTimeout(() => {
        locked.current = false;
      }, 900);
    };
    if (!detailRef.current || prefersReducedMotion()) return apply();
    gsap.to(detailRef.current, {
      x: -delta * 80,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: apply,
    });
  };

  const closeDetail = () => {
    if (locked.current) return;
    locked.current = true;
    const apply = () => {
      setShowDetail(false);
      window.setTimeout(() => {
        locked.current = false;
      }, 700);
    };
    if (!detailRef.current || prefersReducedMotion()) return apply();
    gsap.to(detailRef.current, {
      y: 30,
      scale: 0.96,
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: apply,
    });
  };

  if (n === 0) return <NoMonsterFound />;

  const monster = list[current];

  if (showDetail) {
    return (
      <div className="flex flex-col items-center gap-[32px] w-full py-[20px]">
        <DetailCard
          key={monster.id.toString()}
          monster={monster}
          dir={detailDir.current}
          rootRef={detailRef}
        />
        <div className="flex flex-wrap items-center justify-center gap-[12px] min-[400px]:gap-[16px]">
          {/* sm: icon-only prev/next; md+: labelled (Figma) */}
          <DegamonButton
            hierarchy="outline"
            size="card"
            iconOnly
            aria-label="Kartu Sebelumnya"
            className="md:hidden"
            leadingIcon={<ArrowLeftIcon size={20} />}
            onClick={() => stepDetail(-1)}
          />
          <DegamonButton
            hierarchy="outline"
            size="card"
            className="hidden md:inline-flex"
            leadingIcon={<ArrowLeftIcon size={20} />}
            onClick={() => stepDetail(-1)}>
            Kartu Sebelumnya
          </DegamonButton>
          <DegamonButton size="card" onClick={closeDetail}>
            Sembunyikan
          </DegamonButton>
          <DegamonButton
            hierarchy="outline"
            size="card"
            className="hidden md:inline-flex"
            trailingIcon={<ArrowRightIcon size={20} />}
            onClick={() => stepDetail(1)}>
            Kartu Berikutnya
          </DegamonButton>
          <DegamonButton
            hierarchy="outline"
            size="card"
            iconOnly
            aria-label="Kartu Berikutnya"
            className="md:hidden"
            leadingIcon={<ArrowRightIcon size={20} />}
            onClick={() => stepDetail(1)}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className="stacked-card-carousel flex flex-col items-center gap-[24px] w-full py-[20px] outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Kartu monster Degamon"
      tabIndex={0}
      onKeyDown={handleKeyDown}>
      <div className="relative flex items-center justify-center md:gap-[50px] w-[227px] md:w-full">
        <DecorativeButton side="-left-[40px] md:left-auto" direction="prev" onClick={() => go(-1)} />
        <div
          ref={stageRef}
          className="relative h-[274px] w-[198px] md:h-[440px] md:w-[289px] shrink-0"
          style={{ perspective: 1200, transformStyle: "preserve-3d" }}>
          {uniqueIdx.map((i) => {
            const m = list[i];
            const d = circularOffset(i, current, n);
            const isActive = d === 0;
            return (
              <div
                key={m.id.toString()}
                ref={(el) => {
                  const key = m.id.toString();
                  if (el) cardEls.current.set(key, el);
                  else cardEls.current.delete(key);
                }}
                className={`absolute top-1/2 left-1/2 w-[198px] -ml-[99px] -mt-[137px] md:w-[289px] md:-ml-[144.5px] md:-mt-[200px] will-change-transform touch-none select-none [-webkit-touch-callout:none] cursor-grab active:cursor-grabbing transition-[filter] duration-700 motion-reduce:transition-none ${
                  LAYER_SATURATION[Math.min(Math.abs(d), VISIBLE)]
                }`}
                style={{ opacity: 0, pointerEvents: Math.abs(d) > VISIBLE ? "none" : "auto" }}
                aria-hidden={!isActive}
                onPointerDown={onPointerDown}
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                onClick={() => !isActive && !drag.current?.moved && go(d)}>
                <HoloCard
                  src={m.cardImage ?? ""}
                  rarity={m.rarity as MonsterRarity}
                  width={289}
                  height={400}
                  alt={m.name}
                  sizes="289px"
                  disabledBehaviour={!isActive}
                  className="w-full h-auto"
                  contentClassName="rounded-[8px] shadow-[0_0_20px_#1a1a1a33]"
                />
              </div>
            );
          })}
        </div>
        <DecorativeButton side="-right-[40px] md:right-auto" direction="next" onClick={() => go(1)} />
      </div>
      <div className="flex flex-col items-center gap-[10px]">
        <span
          aria-hidden="true"
          className="card-counter mb-[6px] rounded-full bg-neutral-200 px-[6px] font-sans-paragraph text-xs leading-[18px] text-neutral-500">
          <span className="text-red-500">{current + 1}</span>/{n}
        </span>
        <DegamonButton
          size="card"
          trailingIcon={<ArrowUpRightIcon size={20} />}
          onClick={openDetail}>
          Intip Kartunya
        </DegamonButton>
        {/* Tinggi dipesan 2 baris agar layout di bawahnya tidak bergeser. */}
        <p className="min-h-[36px] max-w-[280px] md:max-w-none text-center font-sans-paragraph text-xs leading-[18px] text-neutral-500">
          {getSwipeHint(current + 1, n)}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {monster.name}, kartu {current + 1} dari {n}
      </p>
    </div>
  );
}
