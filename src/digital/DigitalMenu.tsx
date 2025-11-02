import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * NEW NELLY’S – Digital TV Menu (Auto-fit + Mobile/Desktop Centered)
 * - Fixes prior syntax errors in slidesData (removed stray object, ensured key/bg/content on every slide)
 * - Centers content for phone & desktop, prevents bottom clipping
 * - Reserves safe area for flags + dots + device insets; measures dots height dynamically
 * - Adds lightweight runtime tests via console.assert/console.error
 */

const ROTATE_MS = 7000; // slide duration

const brand = {
  name: "NEW NELLY’S RESTAURANT",
  tagline: "Dominican Soy",
  address: "235 Main Street, New Paltz, NY 12561",
  phone: "845-419-2808",
  hours: "Mon–Sat: 7 AM – 9 PM | Sun: 9 AM – 7 PM",
};

const logoUrl = "/mnt/data/new nelly.jpg";

// Reserved vertical space constants (flag bars + dots + safety)
const FLAG_Y = 24; // 2 x h-3 bars ~24px
const DOTS_Y = 64; // default pagination dots estimate (will be measured at runtime)
const SAFE_Y = 24; // breathing room

const title = (t: string) => (
  <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4 text-center md:text-left">
    <div className="flex items-center gap-4">
      <img src={logoUrl} alt="New Nelly's Logo" className="h-14 md:h-16 w-auto rounded-md bg-white p-1 shadow-md" />
      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">{t}</h1>
    </div>
    <div className="md:text-right leading-tight">
      <div className="text-lg md:text-xl font-semibold">{brand.name}</div>
      <div className="text-sm opacity-80">{brand.tagline}</div>
    </div>
  </div>
);

const footer = (
  <div className="mt-6 pt-4 border-t border-white/20 text-sm flex flex-col md:flex-row items-center justify-center md:justify-between gap-2 text-center">
    <span className="font-medium">{brand.address}</span>
    <span className="font-medium">{brand.phone}</span>
    <span className="opacity-90">{brand.hours}</span>
  </div>
);

// ----------------------
// Accent Layers & Helpers (flag bars, crest, textures)
// ----------------------
const AccentFrame: React.FC = () => (
  <>
    {/* Top flag bar */}
    <div className="pointer-events-none absolute inset-x-0 top-0 h-3">
      <div className="h-full bg-gradient-to-r from-red-600 via-white to-blue-700" />
    </div>
    {/* Bottom flag bar */}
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
    {/* Cane-weave texture */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.4) 0 2px, rgba(0,0,0,0.0) 2px 6px), repeating-linear-gradient(135deg, rgba(255,255,255,0.4) 0 2px, rgba(0,0,0,0.0) 2px 6px)",
      }}
    />
    {/* Plantain leaf subtle veins */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-soft-light"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.25), transparent 45%)",
      }}
    />
  </>
);

// UI helpers
const Panel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={"grid grid-cols-1 md:grid-cols-2 gap-6 " + (className ?? "")}>{children}</div>
);

const Card: React.FC<{ title?: string; children?: React.ReactNode; className?: string }> = ({ title, children, className }) => (
  <div className={"bg-white/10 backdrop-blur-sm rounded-2xl p-5 shadow-md " + (className ?? "")}>
    {title && <div className="text-2xl font-bold mb-3">{title}</div>}
    <div className="grid grid-cols-1 gap-2 text-lg">{children}</div>
  </div>
);

// Photo-forward item (adds optional image slot)
const PhotoItem: React.FC<{ name: string; price?: string; imgSrc?: string; alt?: string; size?: 'sm' | 'md' }> = ({ name, price, imgSrc, alt, size = 'md' }) => (
  <div className={"flex items-center bg-white/10 rounded-xl " + (size === 'sm' ? 'gap-3 p-2' : 'gap-4 p-3')}>
    <div className={(size === 'sm' ? 'h-20 w-20' : 'h-24 w-24') + ' shrink-0 rounded-lg overflow-hidden bg-white/40'}>
      {imgSrc ? (
        <img src={imgSrc} alt={alt || name} className="h-full w-full object-cover" />
      ) : (
        <div className="h-full w-full grid place-items-center text-xs text-black/60">Photo</div>
      )}
    </div>
    <div className="flex-1 flex items-baseline justify-between">
      <span className={"font-semibold pr-3 " + (size === 'sm' ? 'text-base' : '')}>{name}</span>
      {price && <span className="tabular-nums font-bold">{price}</span>}
    </div>
  </div>
);

const Item: React.FC<{ name: string; price?: string }> = ({ name, price }) => (
  <div className="flex items-baseline justify-between">
    <span className="font-semibold pr-3">{name}</span>
    {price && <span className="tabular-nums font-bold">{price}</span>}
  </div>
);

// ===== MENU DATA =====
const slidesData = [
  // 1) Breakfast
  {
    key: "breakfast",
    bg: "from-amber-500 via-orange-500 to-red-500",
    content: (
      <>
        {title("🥞 Breakfast")}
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
        {footer}
      </>
    ),
  },
  // 2) Salads & Sandwiches
  {
    key: "salads-sandwiches",
    bg: "from-emerald-600 via-lime-600 to-green-700",
    content: (
      <>
        {title("🥗 Salads • 🥪 Sandwiches")}
        <Panel>
          <Card title="Salads">
            <PhotoItem name="Green Salad" />
            <PhotoItem name="Potato Salad" />
            <PhotoItem name="Russian Salad" />
          </Card>
          <Card title="Sandwiches">
            <PhotoItem name="Jamon y Queso" />
            <PhotoItem name="Cubano" />
            <PhotoItem name="Bistec" />
            <PhotoItem name="Pollo" />
            <PhotoItem name="Chimi" />
          </Card>
        </Panel>
        {footer}
      </>
    ),
  },
  // 3) Mofongos
  {
    key: "mofongos",
    bg: "from-yellow-500 via-amber-600 to-orange-600",
    content: (
      <>
        {title("🥘 Mofongos")}
        <Card>
          <PhotoItem name="Chicken" />
          <PhotoItem name="Pork" />
          <PhotoItem name="Cheese" />
          <PhotoItem name="Chicharron" />
          <PhotoItem name="Shrimp" />
          <PhotoItem name="Mix" />
        </Card>
        {footer}
      </>
    ),
  },
  // 4) Daily Specials – Monday (tight layout)
  {
    key: "specials-mon",
    bg: "from-sky-600 via-blue-700 to-indigo-700",
    content: (
      <>
        {title("🍛 Daily Specials – Monday")}
        <Card className="p-4">
          <PhotoItem size="sm" name="Baked Chicken" price="7/11" />
          <PhotoItem size="sm" name="Stew Chicken" price="7/11" />
          <PhotoItem size="sm" name="Macaroni & Beef" price="7/11" />
          <PhotoItem size="sm" name="Roast Pork" price="7/11" />
          <PhotoItem size="sm" name="Roast Onion Steak" price="10/14" />
          <PhotoItem size="sm" name="Stew Beef" price="10/14" />
          <PhotoItem size="sm" name="Oxtails" price="12/16" />
          <PhotoItem size="sm" name="Fried Smoked Pork Chops" price="11/15" />
          <PhotoItem size="sm" name="Fried Fish" price="12/16" />
        </Card>
        {footer}
      </>
    ),
  },
  // 5) Daily Specials – Tuesday
  {
    key: "specials-tue",
    bg: "from-cyan-600 via-sky-600 to-blue-700",
    content: (
      <>
        {title("🍛 Daily Specials – Tuesday")}
        <Card>
          <PhotoItem name="Baked Chicken" price="7/11" />
          <PhotoItem name="Stew Chicken" price="7/11" />
          <PhotoItem name="Pepper Chicken" price="10/14" />
          <PhotoItem name="Roast Pork" price="7/11" />
          <PhotoItem name="Stew Eggplant" price="7/11" />
          <PhotoItem name="Steak Beef" price="10/14" />
          <PhotoItem name="Stew Beef" price="10/14" />
          <PhotoItem name="Fried Fish" price="12/16" />
        </Card>
        {footer}
      </>
    ),
  },
  // 6) Daily Specials – Wednesday
  {
    key: "specials-wed",
    bg: "from-purple-600 via-fuchsia-600 to-pink-600",
    content: (
      <>
        {title("🍛 Daily Specials – Wednesday")}
        <Card>
          <PhotoItem name="Baked Chicken" price="7/11" />
          <PhotoItem name="Stew Chicken" price="7/11" />
          <PhotoItem name="Stew Beef" price="10/14" />
          <PhotoItem name="Roast Pork" price="7/11" />
          <PhotoItem name="BBQ Pork Ribs" price="11/15" />
          <PhotoItem name="Fried Fish" price="12/16" />
          <PhotoItem name="Fried Smoked Pork Chops" price="11/15" />
          <PhotoItem name="Chicken Soup" price="6/12" />
        </Card>
        {footer}
      </>
    ),
  },
  // 7) Daily Specials – Thursday
  {
    key: "specials-thu",
    bg: "from-fuchsia-600 via-pink-600 to-rose-600",
    content: (
      <>
        {title("🍛 Daily Specials – Thursday")}
        <Card>
          <PhotoItem name="Baked Chicken" price="7/11" />
          <PhotoItem name="Stew Chicken" price="7/11" />
          <PhotoItem name="Beef Chicken" price="10/14" />
          <PhotoItem name="Roast Pork" price="7/11" />
          <PhotoItem name="Steak & Onions" price="10/14" />
          <PhotoItem name="Stew Beef" price="10/14" />
          <PhotoItem name="Codfish" price="12/16" />
          <PhotoItem name="Fried Pork" price="7/11" />
        </Card>
        {footer}
      </>
    ),
  },
  // 8) Daily Specials – Friday
  {
    key: "specials-fri",
    bg: "from-rose-600 via-red-600 to-orange-700",
    content: (
      <>
        {title("🍛 Daily Specials – Friday")}
        <Card>
          <PhotoItem name="Baked Chicken" price="7/11" />
          <PhotoItem name="Stew Chicken" price="7/11" />
          <PhotoItem name="BBQ Pork Ribs" price="11/15" />
          <PhotoItem name="Roast Pork" price="7/11" />
          <PhotoItem name="Stew Eggplant" price="7/11" />
          <PhotoItem name="Steak & Onions" price="10/14" />
          <PhotoItem name="Stew Oxtails" price="12/16" />
          <PhotoItem name="Fried Smoked Pork Chops" price="11/15" />
        </Card>
        {footer}
      </>
    ),
  },
  // 9) Daily Specials – Saturday
  {
    key: "specials-sat",
    bg: "from-amber-600 via-orange-600 to-red-600",
    content: (
      <>
        {title("🍛 Daily Specials – Saturday")}
        <Card>
          <PhotoItem name="Baked Chicken" price="7/11" />
          <PhotoItem name="Stew Chicken" price="7/11" />
          <PhotoItem name="Stew Pork" price="7/11" />
          <PhotoItem name="Stew Goat" price="11/15" />
          <PhotoItem name="Steak & Onions" price="10/14" />
          <PhotoItem name="Codfish" price="12/16" />
          <PhotoItem name="Fried Smoked Pork Chops" price="11/15" />
          <PhotoItem name="Fried Bonine Chicken" price="8/14" />
          <PhotoItem name="Fried Pork" price="7/11" />
        </Card>
        {footer}
      </>
    ),
  },
  // 10) Daily Specials – Sunday
  {
    key: "specials-sun",
    bg: "from-teal-600 via-emerald-600 to-cyan-700",
    content: (
      <>
        {title("🍛 Daily Specials – Sunday")}
        <Card>
          <PhotoItem name="Baked Chicken" price="7/11" />
          <PhotoItem name="Stew Chicken" price="7/11" />
          <PhotoItem name="Roast Pork" price="7/11" />
          <PhotoItem name="Spare Ribs" price="11/14" />
          <PhotoItem name="Spaghetti w/ Shrimp" price="11/16" />
          <PhotoItem name="Stew Oxtails" price="12/16" />
          <PhotoItem name="Steak & Onions" price="10/14" />
          <PhotoItem name="Fried Tilapia" price="12/16" />
          <PhotoItem name="Seafood Rice" price="11/14" />
        </Card>
        {footer}
      </>
    ),
  },
  // 11) Sides
  {
    key: "sides",
    bg: "from-zinc-700 via-neutral-700 to-stone-700",
    content: (
      <>
        {title("🥟 Sides")}
        <Card className="p-5">
          <PhotoItem name="Fried Sweet Potato" price="5" />
          <PhotoItem name="Fried Green Bananas" price="5" />
          <PhotoItem name="Fried Green Plantains" price="5" />
          <PhotoItem name="Fried Sweet Plantains" price="5" />
          <PhotoItem name="Fried Yucca" price="5" />
          <PhotoItem name="Fried Cassava" price="5" />
        </Card>
        {footer}
      </>
    ),
  },
  // 12) Drinks
  {
    key: "drinks",
    bg: "from-sky-600 via-indigo-600 to-blue-700",
    content: (
      <>
        {title("🧃 Juices • 🥤 Shakes")}
        <Panel className="gap-4">
          <Card title="Juices" className="p-3">
            <Item name="Passionfruit" price="4" />
            <Item name="Tamarind" price="4" />
            <Item name="Lemonade" price="3" />
            <Item name="Mango" price="3" />
            <Item name="Tamarindo" price="3" />
            <Item name="Soursop" price="4" />
            <Item name="Marney" price="4" />
            <Item name="Morir Soñando" price="4" />
          </Card>
          <Card title="Shakes (each)" className="p-3">
            <Item name="Mango" price="5" />
            <Item name="Banana" price="5" />
            <Item name="Papaya" price="5" />
            <Item name="Pineapple" price="5" />
            <Item name="Strawberry" price="5" />
            <Item name="Passionfruit" price="5" />
          </Card>
        </Panel>
        {footer}
      </>
    ),
  },
  // 13) Desserts
  {
    key: "desserts",
    bg: "from-amber-600 via-yellow-600 to-orange-700",
    content: (
      <>
        {title("🍰 Desserts")}
        <Card className="p-3 md:p-5">
          <PhotoItem size="sm" name="Tres Leche" price="4" />
          <PhotoItem size="sm" name="Rice Pudding" price="4" />
          <PhotoItem size="sm" name="Flan" price="4" />
          <PhotoItem size="sm" name="Carrot Cake" price="4" />
          <PhotoItem size="sm" name="Pineapple Cake" price="4" />
          <PhotoItem size="sm" name="Strawberry Cake" price="4" />
          <PhotoItem size="sm" name="Dominican Cake" price="4" />
        </Card>
        {footer}
      </>
    ),
  },
] as const;

type Slide = (typeof slidesData)[number];

export default function DigitalMenu() {
  const [index, setIndex] = useState(0);
  const total = slidesData.length;

  // --- Runtime tests ---
  useEffect(() => {
    const keys = slidesData.map((s) => s.key);
    console.assert(new Set(keys).size === keys.length, "[Test] Slide keys must be unique");
    console.assert(total > 0, "[Test] There should be at least one slide");
    console.assert(FLAG_Y + DOTS_Y + SAFE_Y === 112, "[Test] ReservedY math should equal 112");
    console.assert(
      ["specials-sun","specials-mon","specials-tue","specials-wed","specials-thu","specials-fri","specials-sat"].every(k => keys.includes(k)),
      "[Test] All daily special keys should exist"
    );

    // Additional tests
    try {
      // shape of slides
      slidesData.forEach((s, i) => {
        if (!s || typeof s !== "object") throw new Error(`slide[${i}] is not an object`);
        if (!("key" in s) || typeof (s as Slide).key !== "string") throw new Error(`slide[${i}] missing key`);
        if (!("bg" in s) || typeof (s as Slide).bg !== "string") throw new Error(`slide[${i}] missing bg`);
        if (!("content" in s)) throw new Error(`slide[${i}] missing content`);
      });
      console.assert(slidesData.find(s => s.key === "specials-mon"), "[Test] Monday slide exists");
      console.assert(slidesData.find(s => s.key === "specials-tue"), "[Test] Tuesday slide exists");
      console.assert(slidesData.find(s => s.key === "drinks"), "[Test] Drinks (Juices/Shakes) slide exists");
    } catch (e) {
      console.error("[Test] Slides data shape error:", e);
    }
  }, [total]);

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

  // Today badge logic: map JS day (0=Sun..6=Sat) to specials-* keys
  const dayKeyMap = useMemo(
    () => [
      "specials-sun",
      "specials-mon",
      "specials-tue",
      "specials-wed",
      "specials-thu",
      "specials-fri",
      "specials-sat",
    ],
    []
  );
  const todayKey = dayKeyMap[new Date().getDay()];
  const isToday = slide?.key === todayKey;

  // --- Auto-fit logic: scale content so it always fits the screen ---
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const dotsRef = React.useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const fit = () => {
      const viewportH = window.visualViewport?.height ?? window.innerHeight;
      const viewportW = window.innerWidth;
      const isMobile = viewportW < 768;

      // Reserve space for UI chrome
      const dotsH = dotsRef.current ? Math.ceil(dotsRef.current.getBoundingClientRect().height + 16) : DOTS_Y; // measure + margin
      let reservedY = FLAG_Y + dotsH + SAFE_Y; // px
      // Extra cushion for Monday (largest list) to guarantee fit on small devices
      if (["specials-mon", "drinks"].includes(slidesData[index]?.key)) reservedY += 32;
      const maxH = Math.max(100, viewportH - reservedY);
      const sidePad = isMobile ? 32 : 80; // match px-4/md:px-10
      const maxW = Math.max(100, viewportW - sidePad);

      // Reset scale to measure natural size
      el.style.transform = "scale(1)";

      const rect = el.getBoundingClientRect();
      const neededH = rect.height;
      const neededW = rect.width;
      const s = Math.min(1, maxH / neededH, maxW / neededW);
      console.log("[Menu] Auto-fit measure:", { neededH, maxH, neededW, maxW, s });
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

  if (!slide) {
    return (
      <div className="w-full h-[100dvh] min-h-[100dvh] flex items-center justify-center text-white bg-black">
        <div className="text-center">
          <p className="text-3xl font-bold">Menu is loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[100dvh] min-h-[100dvh] bg-gradient-to-br text-white">
      {/* Accent layers */}
      <AccentFrame />
      <TextureOverlay />
      <CrestWatermark />

      <AnimatePresence mode="wait">
        <motion.div
          key={slide.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className={`relative w-full h-full p-6 md:p-10 bg-gradient-to-br ${slide.bg || "from-slate-700 to-slate-900"} overflow-hidden`}
        >
          {/* Today badge */}
          {isToday && (
            <div className="absolute top-6 right-6">
              <div className="px-4 py-2 rounded-full bg-white text-black font-extrabold tracking-wide shadow-lg uppercase">
                Today
              </div>
            </div>
          )}

          {/* Auto-fit wrapper (centered for phone & desktop) */}
          <div className="absolute inset-0 grid place-items-center px-4 md:px-10 pb-24 md:pb-28">
            <div
              ref={contentRef}
              style={{ transform: `scale(${scale})`, transformOrigin: "top center", width: "max-content" }}
            >
              {slide.content}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide dots */}
      <div
        ref={dotsRef}
        className="absolute left-0 right-0 flex items-center justify-center gap-2"
        style={{ bottom: "max(1rem, env(safe-area-inset-bottom, 0px))", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        {slidesData.map((s, i) => (
          <button
            key={s.key}
            onClick={() => setIndex(i)}
            className={`h-2 w-8 rounded-full transition-all ${i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
