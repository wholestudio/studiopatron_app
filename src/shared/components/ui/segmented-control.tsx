'use client';

import { useLayoutEffect, useRef, type KeyboardEvent } from 'react';

import { cn } from '@/shared/utils/cn';

export type SegmentedOption<T extends string = string> = {
  value: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  options: readonly SegmentedOption<T>[];
  value: T;
  onValueChange: (value: T) => void;

  ariaLabel: string;

  idPrefix: string;
  className?: string;
};

export const segmentedTabId = (idPrefix: string, value: string) => `${idPrefix}-tab-${value}`;
export const segmentedPanelId = (idPrefix: string, value: string) => `${idPrefix}-panel-${value}`;

export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  ariaLabel,
  idPrefix,
  className,
}: SegmentedControlProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const optionsKey = options.map((option) => option.value).join('|');

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const place = () => {
      const active = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      if (!active) return;
      list.style.setProperty('--thumb-x', `${active.offsetLeft}px`);
      list.style.setProperty('--thumb-y', `${active.offsetTop}px`);
      list.style.setProperty('--thumb-w', `${active.offsetWidth}px`);
      list.style.setProperty('--thumb-h', `${active.offsetHeight}px`);
      list.dataset.thumb = 'true';
    };

    place();
    const frame = requestAnimationFrame(() => {
      list.dataset.ready = 'true';
    });

    const observer = new ResizeObserver(place);
    observer.observe(list);
    list.querySelectorAll('[role="tab"]').forEach((tab) => observer.observe(tab));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [value, optionsKey]);

  function select(index: number) {
    const next = options[index];
    if (!next) return;
    onValueChange(next.value);
    tabRefs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = options.findIndex((option) => option.value === value);
    const last = options.length - 1;

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        select(current >= last ? 0 : current + 1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        select(current <= 0 ? last : current - 1);
        break;
      case 'Home':
        event.preventDefault();
        select(0);
        break;
      case 'End':
        event.preventDefault();
        select(last);
        break;
    }
  }

  return (
    <div className={cn('sp-segmented', className)}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={ariaLabel}
        aria-orientation="horizontal"
        className="sp-segmented__list"
        onKeyDown={onKeyDown}
      >
        <span aria-hidden="true" className="sp-segmented__thumb" />
        {options.map((option, index) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={segmentedTabId(idPrefix, option.value)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={selected ? segmentedPanelId(idPrefix, option.value) : undefined}
              tabIndex={selected ? 0 : -1}
              onClick={() => onValueChange(option.value)}
              className="sp-segmented__item"
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
