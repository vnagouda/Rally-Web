"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  PointerEvent,
  KeyboardEvent,
} from "react";
import {
  MobileSlotsPreview,
  MobileCheckoutPreview,
  MobileGameDetailPreview,
} from "@/components/previews/MobilePreviews";
import { assetPath } from "@/lib/assetPath";

const SCREEN_COUNT = 3;
const DEPTH_SLICES = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4];

export function HeroInteractivePhone() {
  const [activeScreen, setActiveScreen] = useState(0);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isTweening, setIsTweening] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const rotRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const tweenTimerRef = useRef<number | null>(null);

  const dragRef = useRef<{
    pointerId: number;
    lastX: number;
    lastY: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (tweenTimerRef.current) window.clearTimeout(tweenTimerRef.current);
    };
  }, []);

  const stopMotion = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (tweenTimerRef.current !== null) {
      window.clearTimeout(tweenTimerRef.current);
      tweenTimerRef.current = null;
    }
    velRef.current = { x: 0, y: 0 };
  }, []);

  // Smoothly completes the spin/flip to the nearest upright 360-degree orientation, then normalises to 0
  const settleUpright = useCallback(() => {
    stopMotion();

    const targetX = Math.round(rotRef.current.x / 360) * 360;
    const targetY = Math.round(rotRef.current.y / 360) * 360;

    setIsTweening(true);
    rotRef.current = { x: targetX, y: targetY };
    setRotX(targetX);
    setRotY(targetY);

    tweenTimerRef.current = window.setTimeout(() => {
      setIsTweening(false);
      rotRef.current = { x: 0, y: 0 };
      setRotX(0);
      setRotY(0);
      tweenTimerRef.current = null;
    }, 760);
  }, [stopMotion]);

  const startInertiaThenReset = useCallback(() => {
    if (reducedMotion) {
      settleUpright();
      return;
    }

    const step = () => {
      velRef.current.x *= 0.91;
      velRef.current.y *= 0.91;

      rotRef.current.x += velRef.current.x;
      rotRef.current.y += velRef.current.y;
      setRotX(rotRef.current.x);
      setRotY(rotRef.current.y);

      if (
        Math.abs(velRef.current.x) < 1.1 &&
        Math.abs(velRef.current.y) < 1.1
      ) {
        rafRef.current = null;
        settleUpright();
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [reducedMotion, settleUpright]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    stopMotion();
    setIsTweening(false);
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragRef.current = {
      pointerId: e.pointerId,
      lastX: e.clientX,
      lastY: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;

    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;

    if (
      !drag.moved &&
      Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 5
    ) {
      drag.moved = true;
    }

    // Free 360-degree spin (Y) and 360-degree flip (X)
    const dRotY = dx * 0.78;
    const dRotX = -dy * 0.78;

    rotRef.current.y += dRotY;
    rotRef.current.x += dRotX;
    velRef.current.y = dRotY * 0.9;
    velRef.current.x = dRotX * 0.9;

    setRotY(rotRef.current.y);
    setRotX(rotRef.current.x);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (e.currentTarget.hasPointerCapture(drag.pointerId)) {
      e.currentTarget.releasePointerCapture(drag.pointerId);
    }

    const wasTap = !drag.moved;
    dragRef.current = null;
    setIsDragging(false);

    if (wasTap) {
      setActiveScreen((prev) => (prev + 1) % SCREEN_COUNT);
      return;
    }

    startInertiaThenReset();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      setActiveScreen((prev) => (prev + 1) % SCREEN_COUNT);
    } else if (e.key === "ArrowLeft") {
      setActiveScreen((prev) => (prev - 1 + SCREEN_COUNT) % SCREEN_COUNT);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      stopMotion();
      setIsTweening(true);
      rotRef.current = { x: 0, y: 360 };
      setRotX(0);
      setRotY(360);
      tweenTimerRef.current = window.setTimeout(() => {
        setIsTweening(false);
        rotRef.current = { x: 0, y: 0 };
        setRotX(0);
        setRotY(0);
      }, 820);
    }
  };

  const isRestingUpright =
    !isDragging && !isTweening && Math.abs(rotX) < 0.5 && Math.abs(rotY) < 0.5;

  const sheenOffset = (((rotY % 180) + 180) % 180) / 180;
  const shadowScaleX = Math.max(
    0.45,
    Math.abs(Math.cos((rotY * Math.PI) / 180))
  );

  return (
    <div className="relative flex flex-col items-center pointer-events-auto">
      <div
        role="region"
        aria-label="Interactive 3D Rally iPhone preview. Drag in any direction to spin or flip 360 degrees; release to settle back upright. Click to switch screens."
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`relative [perspective:1500px] touch-none select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-warm-apricot focus-visible:ring-offset-4 focus-visible:ring-offset-pure-alabaster rounded-[38px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div className={isRestingUpright ? "animate-hero-float" : ""}>
          {/* True-to-scale iPhone 16 Pro 3D Assembly (72:148 aspect ratio) */}
          <div
            className="preserve-3d relative h-[clamp(290px,46svh,420px)] sm:h-[clamp(320px,50svh,464px)] aspect-[72/148] min-w-[164px] sm:min-w-[178px] will-change-transform"
            style={{
              transform: `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`,
              transition: isTweening
                ? "transform 740ms cubic-bezier(0.16, 1, 0.3, 1)"
                : "none",
            }}
          >
            {/* Solid Machined Brushed Titanium Mid-Frame Depth Stack */}
            {DEPTH_SLICES.map((z) => (
              <div
                key={z}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[36px] border border-[#34343B]"
                style={{
                  transform: `translateZ(${z}px)`,
                  backgroundColor: z === 0 ? "#2A2A30" : "#1B1B1F",
                }}
              />
            ))}

            {/* Machined Titanium Side Hardware Buttons */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[2px] top-[19%] w-[2.5px] h-[18px] rounded-l-sm bg-[#3F3F46]"
              style={{ transform: "translateZ(0px)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[2px] top-[27%] w-[2.5px] h-[30px] rounded-l-sm bg-[#3F3F46]"
              style={{ transform: "translateZ(0px)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[2px] top-[37%] w-[2.5px] h-[30px] rounded-l-sm bg-[#3F3F46]"
              style={{ transform: "translateZ(0px)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-[2px] top-[29%] w-[2.5px] h-[44px] rounded-r-sm bg-[#3F3F46]"
              style={{ transform: "translateZ(0px)" }}
            />

            {/* Back Frosted Titanium Glass Face */}
            <div
              aria-hidden="true"
              className="backface-hidden absolute inset-0 rounded-[36px] p-[5px] flex flex-col justify-between overflow-hidden"
              style={{
                transform: "rotateY(180deg) translateZ(6px)",
                background:
                  "linear-gradient(145deg, #2E2E35 0%, #151518 45%, #111113 100%)",
                boxShadow:
                  "1px -1px 0 0 rgba(234, 88, 12, 0.65), 0 28px 54px -22px rgba(17, 17, 19, 0.45)",
              }}
            >
              <div className="w-full h-full rounded-[31px] bg-[#161619] border border-[#2A2A30] p-4 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 15%, rgba(234,88,12,0.14) 0%, rgba(255,255,255,0.03) 38%, transparent 70%)",
                  }}
                />

                {/* Pro Triple-Lens Titanium Camera Plateau */}
                <div className="relative z-10 w-[47%] aspect-square rounded-[20px] bg-[#1B1B20] border border-[#2F2F37] p-2 shadow-inner grid grid-cols-2 grid-rows-2 gap-1.5">
                  <div className="rounded-full bg-[#09090B] border-[2px] border-[#32323A] flex items-center justify-center">
                    <div className="w-3/5 h-3/5 rounded-full bg-gradient-to-br from-[#1B2235] via-[#09090B] to-[#111827] ring-1 ring-[#3F3F46]/60" />
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#FDE68A] to-[#D4A373] ring-1 ring-[#3F3F46]" />
                  </div>
                  <div className="rounded-full bg-[#09090B] border-[2px] border-[#32323A] flex items-center justify-center">
                    <div className="w-3/5 h-3/5 rounded-full bg-gradient-to-br from-[#1B2235] via-[#09090B] to-[#111827] ring-1 ring-[#3F3F46]/60" />
                  </div>
                  <div className="rounded-full bg-[#09090B] border-[2px] border-[#32323A] flex items-center justify-center">
                    <div className="w-3/5 h-3/5 rounded-full bg-gradient-to-br from-[#1B2235] via-[#09090B] to-[#111827] ring-1 ring-[#3F3F46]/60" />
                  </div>
                </div>

                {/* Design-System Rally Emblem */}
                <div className="relative z-10 flex flex-col items-center gap-1.5 my-auto opacity-90">
                  <img
                    src={assetPath("/brand/logo-icon.svg")}
                    alt=""
                    className="w-10 h-10 rounded-xl shadow-md"
                  />
                  <span className="corner-spec text-[8.5px] text-[#A1A1AA]">
                    RALLY UK
                  </span>
                </div>

                <div className="relative z-10 text-center">
                  <span className="corner-spec text-[8px] text-[#52525B]">
                    TURNING QUIET HOURS PACKED
                  </span>
                </div>
              </div>
            </div>

            {/* Front Titanium Bezel & Edge-to-Edge OLED Display */}
            <div
              className="backface-hidden hardware-iphone relative w-full h-full p-[5px] flex flex-col overflow-hidden"
              style={{ transform: "translateZ(5px)" }}
            >
              <div className="relative w-full h-full rounded-[31px] bg-[#09090B] p-[2.5px] overflow-hidden">
                {/* Single subtle metallic bezel specular sweep */}
                <div
                  aria-hidden="true"
                  className="bezel-specular-sweep pointer-events-none absolute -top-24 -left-24 w-20 h-[620px] z-30"
                />

                {/* Dynamic optical glass sheen reacting to 3D rotation */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 hardware-iphone-screen"
                  style={{
                    background: `linear-gradient(${115 + sheenOffset * 30}deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 36%, rgba(234,88,12,0.04) 100%)`,
                  }}
                />

                {/* Edge-to-edge Display Viewport */}
                <div className="relative z-10 w-full h-full hardware-iphone-screen overflow-hidden bg-[#F5F5F7]">
                  <div
                    className="flex h-full w-[300%] will-change-transform"
                    style={{
                      transform: `translate3d(-${(activeScreen * 100) / 3}%, 0, 0)`,
                      transition:
                        "transform 380ms cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  >
                    <div className="w-1/3 h-full shrink-0">
                      <MobileSlotsPreview />
                    </div>
                    <div className="w-1/3 h-full shrink-0">
                      <MobileCheckoutPreview />
                    </div>
                    <div className="w-1/3 h-full shrink-0">
                      <MobileGameDetailPreview />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Studio Contact Shadow */}
      <div
        aria-hidden="true"
        className="floor-contact-shadow w-36 sm:w-44 h-3.5 mt-3 transition-transform duration-200"
        style={{ transform: `scaleX(${shadowScaleX})` }}
      />
    </div>
  );
}
