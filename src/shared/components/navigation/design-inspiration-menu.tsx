"use client";

import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { routes } from "@/shared/constants/routes";

const categories = [
  {
    title: "Modular Kitchen",
    description: "L-shaped, parallel and island layouts built for everyday cooking.",
    image: "/images/header-dropdown/Modular_Kitchen.png",
    href: `${routes.designIdeas}/kitchen-designs`,
  },
  {
    title: "Wardrobe",
    description: "Sliding and hinged wardrobes with smart storage inside.",
    image: "/images/header-dropdown/wardrobe.png",
    href: `${routes.designIdeas}/wardrobe-designs`,
  },
  {
    title: "Living Room",
    description: "TV units, seating and décor for the room you live in most.",
    image: "/images/header-dropdown/living_room.png",
    href: `${routes.designIdeas}/living-room-designs`,
  },
  {
    title: "Master Bedroom",
    description: "Calm, restful bedrooms with beds, side tables and storage.",
    image: "/images/header-dropdown/master_bedroom.png",
    href: `${routes.designIdeas}/bedroom-designs`,
  },
  {
    title: "Kids Bedroom",
    description: "Playful, safe rooms with study corners that grow with them.",
    image: "/images/header-dropdown/kids_bedroom.png",
    href: `${routes.designIdeas}/kids-bedroom-designs`,
  },
  {
    title: "Crockery Units",
    description: "Display cabinets that keep your dinnerware close and on show.",
    image: null,
    href: `${routes.designIdeas}/crockery-units`,
  },
] as const;

const copy =
  "Studio Patron is a trusted end-to-end interior solutions company, built around customer trust, thoughtful design, and reliable execution.";

const menuType =
  "font-[family-name:var(--font-figtree)] leading-none tracking-normal";

type HeaderMenuId = "design" | "cities" | "more";

type HeaderMenuContextValue = {
  active: HeaderMenuId | null;
  show: (id: HeaderMenuId) => void;
  toggle: (id: HeaderMenuId) => void;
  scheduleHide: () => void;
};

const HeaderMenuContext = createContext<HeaderMenuContextValue | null>(null);

function useHeaderMenu() {
  const menu = useContext(HeaderMenuContext);
  if (!menu) {
    throw new Error("Header menu is rendered outside its provider");
  }
  return menu;
}

export function DesignInspirationProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<HeaderMenuId | null>(null);
  const activeRef = useRef<HeaderMenuId | null>(null);
  const pinnedRef = useRef(false);
  const timer = useRef<number | null>(null);

  const clearTimer = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  };

  const show = useCallback((id: HeaderMenuId) => {
    clearTimer();
    if (activeRef.current !== id) pinnedRef.current = false;
    activeRef.current = id;
    setActive(id);
  }, []);

  const toggle = useCallback((id: HeaderMenuId) => {
    clearTimer();
    if (activeRef.current === id && pinnedRef.current) {
      activeRef.current = null;
      pinnedRef.current = false;
      setActive(null);
      return;
    }
    activeRef.current = id;
    pinnedRef.current = true;
    setActive(id);
  }, []);

  const scheduleHide = useCallback(() => {
    if (pinnedRef.current) return;
    clearTimer();
    timer.current = window.setTimeout(() => {
      activeRef.current = null;
      setActive(null);
    }, 150);
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, []);

  useEffect(() => {
    if (!active) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      activeRef.current = null;
      pinnedRef.current = false;
      setActive(null);
    }
    function onPointerDown(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      const header = document.querySelector("header");
      if (header?.contains(target)) return;
      activeRef.current = null;
      pinnedRef.current = false;
      setActive(null);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [active]);

  return (
    <HeaderMenuContext.Provider value={{ active, show, toggle, scheduleHide }}>
      {children}
    </HeaderMenuContext.Provider>
  );
}

export function DesignInspirationTrigger({ className }: { className: string }) {
  const { active, show, scheduleHide } = useHeaderMenu();
  const open = active === "design";

  return (
    <Link
      href={routes.designIdeas}
      className={className}
      aria-expanded={open}
      aria-haspopup="true"
      onMouseEnter={() => show("design")}
      onMouseLeave={scheduleHide}
      onFocus={() => show("design")}
      onBlur={scheduleHide}
    >
      Design Inspiration
    </Link>
  );
}

export function DesignInspirationPanel() {
  const { active, show, scheduleHide } = useHeaderMenu();

  if (active !== "design") return null;

  return (
    <div
      className="absolute top-full left-0 z-50 hidden w-full desktop:block"
      onMouseEnter={() => show("design")}
      onMouseLeave={scheduleHide}
    >
      <div
        className="absolute inset-x-0 bottom-full h-2"
        aria-hidden="true"
      />
      <div className="overflow-x-auto bg-surface">
        <div className="flex h-[var(--dropdown-panel-height)] w-full min-w-[var(--dropdown-min-width)]">
          <div className="pt-[var(--dropdown-padding-top)] pr-0 pb-[var(--dropdown-padding-bottom)] pl-[var(--dropdown-padding-left)]">
            <ul className="grid grid-cols-3 gap-x-[var(--dropdown-col-gap)] gap-y-[var(--dropdown-row-gap)]">
              {categories.map((category) => (
                <li
                  key={category.title}
                  className="flex h-[var(--dropdown-card-height)] w-[var(--dropdown-card-width)] flex-col gap-[var(--dropdown-card-gap)]"
                >
                  <div className="relative h-[var(--dropdown-image-height)] w-full">
                    {category.image ? (
                      <Image
                        src={category.image}
                        alt=""
                        fill
                        sizes="237px"
                        className="object-contain"
                      />
                    ) : null}
                  </div>
                  <div className="relative h-[var(--dropdown-content-height)] w-full">
                    <p
                      className={`${menuType} flex h-[var(--dropdown-title-height)] items-center justify-center text-[18px] font-bold text-button-primary`}
                    >
                      {category.title}
                    </p>
                    <p
                      className={`${menuType} mt-[var(--dropdown-content-gap)] text-center text-[13px] font-normal text-dropdown-muted`}
                    >
                      {category.description}
                    </p>
                    <div
                      className="absolute top-[var(--dropdown-explore-top)] left-[var(--dropdown-explore-left)] flex h-[var(--dropdown-footer-height)] w-[var(--dropdown-footer-width)] items-center justify-between"
                    >
                      <Link
                        href={category.href}
                        className={`${menuType} text-[13px] font-normal text-button-primary underline`}
                      >
                        Explore
                      </Link>
                      <Link
                        href={routes.quote}
                        className={`${menuType} text-[13px] font-normal whitespace-nowrap text-button-primary underline`}
                      >
                        Get Estimate
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-[var(--dropdown-divider-gap)] shrink-0" />
          <div className="relative w-[var(--dropdown-divider-width)] shrink-0">
            <div
              className="absolute top-[var(--dropdown-divider-padding-top)] h-[var(--dropdown-divider-height)] w-[var(--dropdown-divider-width)] rounded-[var(--dropdown-divider-radius)] bg-dropdown-divider"
              aria-hidden="true"
            />
          </div>
          <div className="w-[var(--dropdown-copy-gap)] shrink-0" />
          <div className="relative w-[var(--dropdown-copy-width)] shrink-0">
            <p
              className={`${menuType} absolute top-[var(--dropdown-copy-padding-top)] w-[var(--dropdown-copy-width)] text-[18px] font-semibold text-button-primary`}
            >
              {copy}
            </p>
          </div>
          <div className="w-[var(--dropdown-copy-right)] shrink-0" />
        </div>
      </div>
    </div>
  );
}

const cities = [
  {
    title: "Hyderabad",
    description: "L-shaped, parallel and island layouts built for everyday cooking.",
    image: "/images/header-dropdown/Hyderabad.png",
  },
  {
    title: "Vizag",
    description: "L-shaped, parallel and island layouts built for everyday cooking.",
    image: "/images/header-dropdown/Vizag.png",
  },
] as const;

export function CitiesTrigger({ className }: { className: string }) {
  const { active, show, toggle, scheduleHide } = useHeaderMenu();
  const open = active === "cities";

  return (
    <button
      type="button"
      className={`${className} cursor-pointer`}
      aria-expanded={open}
      aria-haspopup="true"
      onMouseEnter={() => show("cities")}
      onMouseLeave={scheduleHide}
      onFocus={() => show("cities")}
      onBlur={scheduleHide}
      onClick={() => toggle("cities")}
    >
      Cities
    </button>
  );
}

export function CitiesPanel() {
  const { active, show, scheduleHide } = useHeaderMenu();

  if (active !== "cities") return null;

  return (
    <div
      className="absolute top-full left-0 z-50 hidden w-full desktop:block"
      onMouseEnter={() => show("cities")}
      onMouseLeave={scheduleHide}
    >
      <div
        className="absolute inset-x-0 bottom-full h-2"
        aria-hidden="true"
      />
      <div className="overflow-x-auto bg-surface">
        <div className="flex w-max min-w-full">
          <div className="pt-[var(--cities-padding-top)] pr-0 pb-[var(--cities-padding-bottom)] pl-[var(--cities-padding-left)]">
            <ul className="flex gap-x-[var(--cities-card-gap)]">
              {cities.map((city) => (
                <li
                  key={city.title}
                  className="flex w-[var(--dropdown-card-width)] flex-col gap-[var(--dropdown-card-gap)]"
                >
                  <div className="relative h-[var(--dropdown-image-height)] overflow-hidden rounded-[20px]">
                    <Image
                      src={city.image}
                      alt=""
                      fill
                      sizes="237px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-[var(--dropdown-content-gap)]">
                    <p
                      className={`${menuType} flex h-[var(--dropdown-title-height)] items-center justify-center text-[18px] font-bold text-button-primary`}
                    >
                      {city.title}
                    </p>
                    <p
                      className={`${menuType} text-center text-[13px] font-normal text-dropdown-muted`}
                    >
                      {city.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-[var(--cities-divider-gap)] shrink-0" />
          <div className="flex w-[var(--dropdown-divider-width)] shrink-0 pt-[var(--cities-padding-top)] pb-[var(--cities-padding-bottom)]">
            <div
              className="h-full w-full rounded-[var(--dropdown-divider-radius)] bg-dropdown-divider"
              aria-hidden="true"
            />
          </div>
          <div className="w-[var(--cities-copy-gap)] shrink-0" />
          <div className="flex w-[var(--dropdown-copy-width)] shrink-0 items-center">
            <p
              className={`${menuType} w-[var(--dropdown-copy-width)] text-[18px] font-semibold text-button-primary`}
            >
              {copy}
            </p>
          </div>
          <div className="w-[var(--dropdown-copy-right)] shrink-0" />
        </div>
      </div>
    </div>
  );
}

const moreLinks = [
  { label: "Refer a Friend", href: routes.refer },
  { label: "Career", href: routes.career },
  { label: "About Us", href: routes.about },
  { label: "Contact Us", href: routes.contact },
] as const;

export function MoreTrigger({ className }: { className: string }) {
  const { active, show, toggle, scheduleHide } = useHeaderMenu();
  const open = active === "more";

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => show("more")}
      onMouseLeave={scheduleHide}
    >
      <button
        type="button"
        className="inline-flex h-full w-full cursor-pointer items-center justify-center gap-[var(--space-1)]"
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={() => show("more")}
        onBlur={scheduleHide}
        onClick={() => toggle("more")}
      >
        More
      </button>
      {open ? (
        <div className="absolute top-full left-0 z-50 pt-2">
          <nav
            aria-label="More"
            className="flex min-w-[168px] flex-col gap-4 rounded-[16px] bg-surface p-4 shadow-[0_8px_28px_rgba(23,26,32,0.12)]"
          >
            {moreLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="whitespace-nowrap font-[family-name:var(--font-figtree)] text-[16px] font-normal leading-none tracking-normal text-button-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
