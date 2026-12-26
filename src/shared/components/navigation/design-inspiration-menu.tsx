'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { routes } from '@/shared/constants/routes';

type CategoryItem = {
  title: string;
  description: string;
  image: string | null;
  href?: string;
};

const categories: readonly CategoryItem[] = [
  {
    title: 'Modular Kitchen',
    description: 'L-shaped, parallel and island layouts built for everyday cooking.',
    image: '/images/header-dropdown/Modular_Kitchen.png',
    href: routes.modularKitchen,
  },
  {
    title: 'Wardrobe',
    description: 'Sliding and hinged wardrobes with smart storage inside.',
    image: '/images/header-dropdown/wardrobe.png',
    href: routes.wardrobe,
  },
  {
    title: 'Living Room',
    description: 'TV units, seating and décor for the room you live in most.',
    image: '/images/header-dropdown/living_room.png',
    href: routes.livingRoom,
  },
  {
    title: 'Master Bedroom',
    description: 'Calm, restful bedrooms with beds, side tables and storage.',
    image: '/images/header-dropdown/master_bedroom.png',
    href: routes.masterBedroom,
  },
  {
    title: 'Kids Bedroom',
    description: 'Playful, safe rooms with study corners that grow with them.',
    image: '/images/header-dropdown/kids_bedroom.png',
    href: routes.kidsBedroom,
  },
  {
    title: 'Crockery Units',
    description: 'Display cabinets that keep your dinnerware close and on show.',
    image: null,
    href: routes.crockeryUnits,
  },
] as const;

const copy =
  'Studio Patron is a trusted end-to-end interior solutions company, built around customer trust, thoughtful design, and reliable execution.';

const menuType = 'font-[family-name:var(--font-figtree)] leading-none tracking-normal';

type HeaderMenuId = 'design' | 'cities' | 'more';

type HeaderMenuContextValue = {
  active: HeaderMenuId | null;
  show: (id: HeaderMenuId) => void;
  toggle: (id: HeaderMenuId) => void;
  close: () => void;
  scheduleHide: () => void;
};

const HeaderMenuContext = createContext<HeaderMenuContextValue | null>(null);

function useHeaderMenu() {
  const menu = useContext(HeaderMenuContext);
  if (!menu) {
    throw new Error('Header menu is rendered outside its provider');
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

  const close = useCallback(() => {
    clearTimer();
    activeRef.current = null;
    pinnedRef.current = false;
    setActive(null);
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
      if (event.key !== 'Escape') return;
      activeRef.current = null;
      pinnedRef.current = false;
      setActive(null);
    }
    function onPointerDown(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      const header = document.querySelector('header');
      if (header?.contains(target)) return;
      activeRef.current = null;
      pinnedRef.current = false;
      setActive(null);
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [active]);

  return (
    <HeaderMenuContext.Provider value={{ active, show, toggle, close, scheduleHide }}>
      {children}
    </HeaderMenuContext.Provider>
  );
}

export function DesignInspirationTrigger({ className }: { className: string }) {
  const { active, show, toggle, scheduleHide } = useHeaderMenu();
  const open = active === 'design';

  return (
    <button
      type="button"
      className={`${className} cursor-pointer`}
      aria-expanded={open}
      aria-haspopup="true"
      onMouseEnter={() => show('design')}
      onMouseLeave={scheduleHide}
      onFocus={() => show('design')}
      onBlur={scheduleHide}
      onClick={() => toggle('design')}
    >
      Design Inspiration
    </button>
  );
}

export function DesignInspirationPanel() {
  const { active, show, close, scheduleHide } = useHeaderMenu();

  if (active !== 'design') return null;

  return (
    <div
      className="desktop:block absolute top-full left-0 z-50 hidden w-full"
      onMouseEnter={() => show('design')}
      onMouseLeave={scheduleHide}
    >
      <div className="absolute inset-x-0 bottom-full h-2" aria-hidden="true" />
      <div className="bg-surface overflow-x-auto">
        <div className="flex h-[var(--dropdown-panel-height)] w-full min-w-[var(--dropdown-min-width)]">
          <div className="pt-[var(--dropdown-padding-top)] pr-0 pb-[var(--dropdown-padding-bottom)] pl-[var(--dropdown-padding-left)]">
            <ul className="grid grid-cols-3 gap-x-[var(--dropdown-col-gap)] gap-y-[var(--dropdown-row-gap)]">
              {categories.map((category) => (
                <li
                  key={category.title}
                  className="flex h-[var(--dropdown-card-height)] w-[var(--dropdown-card-width)] flex-col gap-[var(--dropdown-card-gap)]"
                >
                  {category.href ? (
                    <Link
                      href={category.href}
                      onClick={close}
                      className="relative block h-[var(--dropdown-image-height)] w-full"
                    >
                      {category.image ? (
                        <Image
                          src={category.image}
                          alt={category.title}
                          fill
                          sizes="237px"
                          className="object-contain"
                        />
                      ) : null}
                    </Link>
                  ) : (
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
                  )}
                  <div className="relative h-[var(--dropdown-content-height)] w-full">
                    {category.href ? (
                      <Link
                        href={category.href}
                        onClick={close}
                        className={`${menuType} text-button-primary flex h-[var(--dropdown-title-height)] items-center justify-center text-[18px] font-bold`}
                      >
                        {category.title}
                      </Link>
                    ) : (
                      <p
                        className={`${menuType} text-button-primary flex h-[var(--dropdown-title-height)] items-center justify-center text-[18px] font-bold`}
                      >
                        {category.title}
                      </p>
                    )}
                    <p
                      className={`${menuType} text-dropdown-muted mt-[var(--dropdown-content-gap)] text-center text-[13px] font-normal`}
                    >
                      {category.description}
                    </p>
                    <div className="absolute top-[var(--dropdown-explore-top)] left-[var(--dropdown-explore-left)] flex h-[var(--dropdown-footer-height)] w-[var(--dropdown-footer-width)] items-center justify-between">
                      {category.href ? (
                        <Link
                          href={category.href}
                          onClick={close}
                          className={`${menuType} text-button-primary cursor-pointer text-[13px] font-normal underline`}
                        >
                          Explore
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className={`${menuType} text-button-primary cursor-pointer text-[13px] font-normal underline`}
                        >
                          Explore
                        </button>
                      )}
                      <Link
                        href={routes.calculator}
                        onClick={close}
                        className={`${menuType} text-button-primary cursor-pointer text-[13px] font-normal whitespace-nowrap underline`}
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
              className="bg-dropdown-divider absolute top-[var(--dropdown-divider-padding-top)] h-[var(--dropdown-divider-height)] w-[var(--dropdown-divider-width)] rounded-[var(--dropdown-divider-radius)]"
              aria-hidden="true"
            />
          </div>
          <div className="w-[var(--dropdown-copy-gap)] shrink-0" />
          <div className="relative w-[var(--dropdown-copy-width)] shrink-0">
            <p
              className={`${menuType} text-button-primary absolute top-[var(--dropdown-copy-padding-top)] w-[var(--dropdown-copy-width)] text-[18px] font-semibold`}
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
    title: 'Hyderabad',
    description: 'L-shaped, parallel and island layouts built for everyday cooking.',
    image: '/images/header-dropdown/Hyderabad.png',
    href: routes.hyderabad,
  },
  {
    title: 'Vizag',
    description: 'L-shaped, parallel and island layouts built for everyday cooking.',
    image: '/images/header-dropdown/Vizag.png',
    href: routes.vizag,
  },
] as const;

export function CitiesTrigger({ className }: { className: string }) {
  const { active, show, toggle, scheduleHide } = useHeaderMenu();
  const open = active === 'cities';

  return (
    <button
      type="button"
      className={`${className} cursor-pointer`}
      aria-expanded={open}
      aria-haspopup="true"
      onMouseEnter={() => show('cities')}
      onMouseLeave={scheduleHide}
      onFocus={() => show('cities')}
      onBlur={scheduleHide}
      onClick={() => toggle('cities')}
    >
      Cities
    </button>
  );
}

export function CitiesPanel() {
  const { active, show, close, scheduleHide } = useHeaderMenu();

  if (active !== 'cities') return null;

  return (
    <div
      className="desktop:block absolute top-full left-0 z-50 hidden w-full"
      onMouseEnter={() => show('cities')}
      onMouseLeave={scheduleHide}
    >
      <div className="absolute inset-x-0 bottom-full h-2" aria-hidden="true" />
      <div className="bg-surface overflow-x-auto">
        <div className="flex w-max min-w-full">
          <div className="pt-[var(--cities-padding-top)] pr-0 pb-[var(--cities-padding-bottom)] pl-[var(--cities-padding-left)]">
            <ul className="flex gap-x-[var(--cities-card-gap)]">
              {cities.map((city) => (
                <li
                  key={city.title}
                  className="flex w-[var(--dropdown-card-width)] flex-col gap-[var(--dropdown-card-gap)]"
                >
                  <Link
                    href={city.href}
                    onClick={close}
                    className="relative block h-[var(--dropdown-image-height)] overflow-hidden rounded-[20px]"
                  >
                    <Image src={city.image} alt={city.title} fill sizes="237px" className="object-cover" />
                  </Link>
                  <div className="flex flex-col gap-[var(--dropdown-content-gap)]">
                    <Link
                      href={city.href}
                      onClick={close}
                      className={`${menuType} text-button-primary flex h-[var(--dropdown-title-height)] items-center justify-center text-[18px] font-bold`}
                    >
                      {city.title}
                    </Link>
                    <p
                      className={`${menuType} text-dropdown-muted text-center text-[13px] font-normal`}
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
              className="bg-dropdown-divider h-full w-full rounded-[var(--dropdown-divider-radius)]"
              aria-hidden="true"
            />
          </div>
          <div className="w-[var(--cities-copy-gap)] shrink-0" />
          <div className="flex w-[var(--dropdown-copy-width)] shrink-0 items-center">
            <p
              className={`${menuType} text-button-primary w-[var(--dropdown-copy-width)] text-[18px] font-semibold`}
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

const moreItems = [
  { label: 'Refer a Friend', href: routes.refer },
  { label: 'Career', href: routes.career },
  { label: 'About Us', href: routes.about },
  { label: 'Contact Us', href: routes.contact },
] as const;

export function MoreTrigger({ className }: { className: string }) {
  const { active, show, toggle, close, scheduleHide } = useHeaderMenu();
  const open = active === 'more';

  return (
    <div className="relative" onMouseEnter={() => show('more')} onMouseLeave={scheduleHide}>
      <button
        type="button"
        className={`${className} cursor-pointer`}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={() => show('more')}
        onBlur={scheduleHide}
        onClick={() => toggle('more')}
      >
        More
      </button>
      {open ? (
        <div className="absolute top-full left-0 z-50 pt-2">
          <nav
            aria-label="More"
            className="bg-surface flex min-w-[168px] flex-col gap-4 rounded-[16px] p-4 shadow-[0_8px_28px_rgba(23,26,32,0.12)]"
          >
            {moreItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={close}
                className="text-button-primary text-left font-[family-name:var(--font-figtree)] text-[16px] leading-none font-normal tracking-normal whitespace-nowrap"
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
