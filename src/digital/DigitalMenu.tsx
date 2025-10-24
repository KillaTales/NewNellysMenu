import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * NEW NELLY’S – Digital TV Menu (Vite + Tailwind + Framer Motion)
 * - Fullscreen, auto-rotating slides (7s)
 * - Photo-forward items (add imgSrc to show food pictures)
 * - Dominican accents (flag bars, crest watermark, tropical texture)
 * - Auto-fit scaling so everything fits the screen
 */

const ROTATE_MS = 7000; // slide duration

const brand = {
  name: "NEW NELLY’S RESTAURANT",
  tagline: "Dominican Soy",
  address: "235 Main Street, New Paltz, NY 12561",
  phone: "845-419-2808",
  hours: "Mon–Sat: 7 AM – 9 PM | Sun: 9 AM – 7 PM",
};

const logoUrl = "/images/new-nelly-logo.svg";

// Accent layers
const AccentFrame: React.FC = () => (
  <>
    <div className="pointer-events-none absolute inset-x-0 top-0 h-3">
      <div className="h-full bg-gradient-to-r from-red-600 via-white to-blue-700" />
    </div>
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3">
      <div className="h-full bg-gradient-to-r from-blue-700 via-white to-red-600" />
    </div>
  </>
);

const CrestWatermark: React.FC = () => (
  <svg
    className="pointer-events-none absolute opacity-10 -right-8 -bottom-8 w-[38rem] h-[38rem]"
    viewBox="0 0 200 200"
    aria-hidden
  >
    <defs>
      <linearGradient id="g" x1="0" x2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#d1d5db" />
      </linearGradient>
    </defs>
    <path d="M100 10l60 20v45c0 45-26 86-60 115C66 161 40 120 40 75V30l60-20z" fill="url(#g)" />
    <path d="M70 75h60v10H70zM70 95h60v10H70zM70 55h60v10H70z" fill="#ffffff" />
  </svg>
);

const TextureOverlay: React.FC = () => (
  <>
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.4) 0 2px, rgba(0,0,0,0.0) 2px 6px), repeating-linear-gradient(135deg, rgba(255,255,255,0.4) 0 2px, rgba(0,0,0,0.0) 2px 6px)",
      }}
    />
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.25), transparent 45%)",
      }}
    />
  </>
);

// UI
const Title = (t: string) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-4">
      <img src={logoUrl} alt="New Nelly's Logo" className="h-16 w-auto rounded-md bg-white p-1 shadow-md" />
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow">{t}</h1>
    </div>
    <div className="text-right leading-tight">
      <div className="text-xl font-semibold">{brand.name}</div>
      <div className="text-sm opacity-80">{brand.tagline}</div>
    </div>
  </div>
);

const Footer = (
  <div className="mt-6 pt-4 border-t border-white/20 text-sm flex flex-wrap items-center justify-between gap-2">
    <span className="font-medium">{brand.address}</span>
    <span className="font-medium">{brand.phone}</span>
    <span className="opacity-90">{brand.hours}</span>
  </div>
);

const Panel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={"grid grid-cols-1 md:grid-cols-2 gap-6 " + (className ?? "")}>{children}</div>
);

const Card: React.FC<{ title?: string; children?: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 shadow-md">
    {title && <div className="text-2xl font-bold mb-3">{title}</div>}
    <div className="grid grid-cols-1 gap-2 text-lg">{children}</div>
  </div>
);

const PhotoItem: React.FC<{ name: string; price?: string; imgSrc?: string; alt?: string }> = ({ name, price, imgSrc, alt }) => (
  <div className="flex items-center gap-4 bg-white/10 rounded-xl p-3">
    <div className="h-24 w-24 shrink-0 rounded-lg overflow-hidden bg-white/40">
      {imgSrc ? (
        <img src={imgSrc} alt={alt || name} className="h-full w-full object-cover" />
      ) : (
        <div className="h-full w-full grid place-items-center text-xs text-black/60">Photo</div>
      )}
    </div>
    <div className="flex-1 flex items-baseline justify-between">
      <span className="font-semibold pr-3">{name}</span>
      {price && <span className="tabular-nums font-bold">{price}</span>}
    </div>
  </div>
);

// Slides (short set; you can extend with all items from your canvas)
const slidesData = [
  {
    key: "breakfast",
    bg: "from-amber-500 via-orange-500 to-red-500",
    content: (
      <>
        {Title("🥞 Breakfast")}
        <Panel>
          <Card>
            <PhotoItem name="Mangú" />
            <PhotoItem name="Yuca" />
            <PhotoItem name="Papas" />
            <PhotoItem name="Yautía" />
            <PhotoItem name="Green Banana" />
          </Card>
          <Card>
            <PhotoItem name="Fried Salami" />
            <PhotoItem name="Fried Cheese" />
            <PhotoItem name="Fried Egg" />
            <PhotoItem name="Spaghetti" />
            <PhotoItem name="Stew Jamina" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
  {
    key: "drinks",
    bg: "from-sky-600 via-indigo-600 to-blue-700",
    content: (
      <>
        {Title("🧃 Juices • 🥤 Shakes")}
        <Panel>
          <Card title="Juices">
            <PhotoItem name="Passionfruit" price="4" />
            <PhotoItem name="Tamarind" price="4" />
            <PhotoItem name="Lemonade" price="3" />
            <PhotoItem name="Mango" price="3" />
          </Card>
          <Card title="Shakes (each)">
            <PhotoItem name="Mango" price="5" />
            <PhotoItem name="Banana" price="5" />
            <PhotoItem name="Papaya" price="5" />
            <PhotoItem name="Pineapple" price="5" />
          </Card>
        </Panel>
        {Footer}
      </>
    ),
  },
];

console.log("[Menu] Slides:", slidesData.length, "Rotate:", ROTATE_MS);
slidesData.forEach((s, i) => {
  console.assert(!!s.key, `[Menu] Slide ${i} missing key`);
  console.assert(!!s.bg, `[Menu] Slide ${i} (key=${s.key}) missing bg`);
});

export default function DigitalMenu() {
  const [index, setIndex] = useState(0);
  const total = slidesData.length;

  useEffect(() => {
    if (total === 0) return console.error("[Menu] No slides available");
    console.log("[Menu] Mount: total=", total, "ROTATE_MS=", ROTATE_MS);
    const id = setInterval(() => {
      setIndex((i) => {
        const next = (i + 1) % total;
        console.log("[Menu] Auto-advance:", { from: i, to: next });
        return next;
      });
    }, ROTATE_MS);
    return () => {
      console.log("[Menu] Cleanup interval");
      clearInterval(id);
    };
  }, [total]);

  const slide = useMemo(() => {
    const s = slidesData[index];
    console.log("[Menu] Render index=", index, "key=", s?.key);
    return s;
  }, [index]);

  if (!slide) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-white bg-black">
        <div className="text-center">
          <p className="text-3xl font-bold">Menu is loading…</p>
          <p className="opacity-80 mt-2">Slides not found.</p>
        </div>
      </div>
    );
  }

  const bgClass = slide.bg || "from-slate-700 to-slate-900";

  // Auto-fit wrapper
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const fit = () => {
      const viewportH = window.innerHeight;
      const viewportW = window.innerWidth;
      const reservedY = 3 + 3 + 56;
      const maxH = Math.max(100, viewportH - reservedY);
      const maxW = Math.max(100, viewportW - 32);
      el.style.transform = "scale(1)";
      el.style.transformOrigin = "top left";
      const rect = el.getBoundingClientRect();
      const s = Math.min(1, maxH / rect.height, maxW / rect.width);
      console.log("[Menu] Auto-fit measure:", { neededH: rect.height, maxH, neededW: rect.width, maxW, s });
      setScale(s);
    };

    const raf = requestAnimationFrame(fit);
    const onResize = () => requestAnimationFrame(fit);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [index]);

  return (
    <div className="relative w-full h-screen bg-gradient-to-br text-white">
      <AccentFrame />
      <TextureOverlay />
      <CrestWatermark />

      <AnimatePresence mode="wait">
        <motion.div
          key={slide.key || index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className={`relative w-full h-full p-6 md:p-10 bg-gradient-to-br ${bgClass} overflow-hidden`}
        >
          <div
            ref={contentRef}
            style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: "max-content" }}
          >
            {slide.content}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2">
        {slidesData.map((s, i) => (
          <button
            key={s.key || i}
            onClick={() => setIndex(i)}
            className={`h-2 w-8 rounded-full transition-all ${i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
