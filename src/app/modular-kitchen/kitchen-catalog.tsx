'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

import {
  kitchenDesignsContent,
  kitchenLayouts,
  type KitchenDesignCardItem,
} from './content/kitchen-designs';
import { KitchenDesignCard } from './kitchen-design-card';
import { Container, Grid, Panel, Section } from '@/shared/components/layout';

import '@/shared/styles/kitchen-designs-section.css';
import '@/shared/styles/kitchen-filter-section.css';

const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price low to high' },
  { value: 'price-desc', label: 'Price high to low' },
] as const;

type SortValue = (typeof sortOptions)[number]['value'];

type FilterKey = 'layout' | 'colour' | 'finish' | 'budget' | 'size' | 'sort';

const layoutChips = [
  { id: 'all', label: 'All designs' },
  { id: 'L-shaped', label: 'L-shaped' },
  { id: 'U-shaped', label: 'U-shaped' },
  { id: 'Parallel', label: 'Parallel' },
  { id: 'Straight', label: 'Straight' },
  { id: 'Island', label: 'Island' },
  { id: 'Open', label: 'Open' },
] as const;

function uniqueValues(items: readonly KitchenDesignCardItem[], key: keyof KitchenDesignCardItem) {
  return [...new Set(items.map((item) => String(item[key])))];
}

function readParam(params: URLSearchParams, key: FilterKey, allowed: readonly string[], fallback: string) {
  const value = params.get(key);
  return value && allowed.includes(value) ? value : fallback;
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
  className,
  allowClear = true,
  buttonLabel,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  className?: string;
  allowClear?: boolean;
  buttonLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = buttonLabel ?? (value || label);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`sp-kf-select ${className ?? ''}`}>
      <button
        type="button"
        className="sp-kf-select__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{selected}</span>
        <span className="sp-kf-select__chevron" aria-hidden="true" />
      </button>
      {open ? (
        <ul id={listId} role="listbox" className="sp-kf-select__menu">
          {allowClear ? (
            <li>
              <button
                type="button"
                role="option"
                aria-selected={!value}
                className="sp-kf-select__option"
                onClick={() => {
                  onChange('');
                  setOpen(false);
                }}
              >
                {label}
              </button>
            </li>
          ) : null}
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={value === option}
                className="sp-kf-select__option"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

const GRID_SIZE = 6;

export function KitchenCatalog({ children }: { children?: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const items = kitchenDesignsContent.items;

  const colours = uniqueValues(items, 'colour');
  const finishes = uniqueValues(items, 'finish');
  const budgets = uniqueValues(items, 'budget');
  const sizes = uniqueValues(items, 'kitchenSize');
  const sortValues = sortOptions.map((option) => option.value);

  const layout = readParam(searchParams, 'layout', kitchenLayouts, 'all');
  const colour = readParam(searchParams, 'colour', colours, '');
  const finish = readParam(searchParams, 'finish', finishes, '');
  const budget = readParam(searchParams, 'budget', budgets, '');
  const size = readParam(searchParams, 'size', sizes, '');
  const sort = readParam(searchParams, 'sort', sortValues, 'popular') as SortValue;

  function updateParams(next: Partial<Record<FilterKey, string>>) {
    const params = new URLSearchParams(searchParams.toString());
    const merged = {
      layout,
      colour,
      finish,
      budget,
      size,
      sort,
      ...next,
    };

    (Object.keys(merged) as FilterKey[]).forEach((key) => {
      const value = merged[key];
      const isDefault =
        (key === 'layout' && value === 'all') ||
        (key === 'sort' && value === 'popular') ||
        (key !== 'layout' && key !== 'sort' && !value);
      if (isDefault) params.delete(key);
      else params.set(key, value);
    });

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  const filtered = items
    .filter((item) => (layout === 'all' ? true : item.layout === layout))
    .filter((item) => (colour ? item.colour === colour : true))
    .filter((item) => (finish ? item.finish === finish : true))
    .filter((item) => (budget ? item.budget === budget : true))
    .filter((item) => (size ? item.kitchenSize === size : true))
    .slice()
    .sort((a, b) => {
      if (sort === 'newest') return b.publishedAt.localeCompare(a.publishedAt);
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      return b.popularity - a.popularity;
    });

  const sortLabel = sortOptions.find((option) => option.value === sort)?.label ?? 'Most popular';
  const firstGrid = filtered.slice(0, GRID_SIZE);
  const secondGrid = filtered.slice(GRID_SIZE, GRID_SIZE * 2);

  return (
    <>
      <Section id="kitchen-filters" aria-label="Kitchen layout filters" className="sp-kf">
        <Panel className="sp-kf__panel">
          <p className="sp-kf__label">Kitchen Layout</p>

          <div className="sp-kf__chips" role="radiogroup" aria-label="Kitchen layout">
            {layoutChips.map((chip) => {
              const active = layout === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className="sp-kf-chip"
                  data-active={active ? 'true' : undefined}
                  onClick={() => updateParams({ layout: chip.id })}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="sp-kf__toolbar">
            <div className="sp-kf__dropdowns">
              <FilterSelect
                label="Colour"
                value={colour}
                options={colours}
                onChange={(value) => updateParams({ colour: value })}
              />
              <FilterSelect
                label="Finish"
                value={finish}
                options={finishes}
                onChange={(value) => updateParams({ finish: value })}
              />
              <FilterSelect
                label="Budget"
                value={budget}
                options={budgets}
                onChange={(value) => updateParams({ budget: value })}
              />
              <FilterSelect
                label="Kitchen size"
                value={size}
                options={sizes}
                onChange={(value) => updateParams({ size: value })}
              />
            </div>

            <div className="sp-kf__meta">
              <p className="sp-kf__count">
                {filtered.length} {filtered.length === 1 ? 'design' : 'designs'}
              </p>
              <FilterSelect
                label="Most popular"
                buttonLabel={`Sort: ${sortLabel}`}
                value={sortLabel}
                options={sortOptions.map((option) => option.label)}
                allowClear={false}
                className="sp-kf-select--sort"
                onChange={(nextLabel) => {
                  const next = sortOptions.find((option) => option.label === nextLabel);
                  updateParams({ sort: next?.value ?? 'popular' });
                }}
              />
            </div>
          </div>
        </Panel>
      </Section>

      <Section id="kitchen-designs" aria-labelledby="kitchen-designs-heading" className="sp-kitchen-designs">
        <Container>
          <Panel>
            <div className="sp-kd-header">
              <h2 id="kitchen-designs-heading" className="sp-kd-header__title">
                All kitchen designs
              </h2>
              <p className="sp-kd-header__count">
                Showing {filtered.length} of {items.length}
              </p>
            </div>

            {firstGrid.length > 0 ? (
              <Grid columns={3} className="sp-kitchen-designs__grid">
                {firstGrid.map((item) => (
                  <KitchenDesignCard key={item.id} item={item} />
                ))}
              </Grid>
            ) : (
              <div className="sp-kd-empty">
                <p className="sp-kd-empty__title">No designs match these filters.</p>
                <button
                  type="button"
                  className="sp-button sp-button--primary sp-button--md"
                  onClick={() =>
                    updateParams({
                      layout: 'all',
                      colour: '',
                      finish: '',
                      budget: '',
                      size: '',
                    })
                  }
                >
                  Clear filters
                </button>
              </div>
            )}
          </Panel>
        </Container>
      </Section>

      {children}

      {secondGrid.length > 0 ? (
        <Section
          id="more-kitchen-designs"
          aria-label="More kitchen designs"
          className="sp-kitchen-designs sp-kitchen-designs--more"
        >
          <Container>
            <Panel>
              <Grid columns={3} className="sp-kitchen-designs__grid">
                {secondGrid.map((item) => (
                  <KitchenDesignCard key={item.id} item={item} />
                ))}
              </Grid>
            </Panel>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
