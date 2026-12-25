'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

import type { CalculatorOption } from '@/shared/components/calculator/types';
import { cn } from '@/shared/utils/cn';

type OptionCardProps = {
  option: CalculatorOption;
  name: string;
  selected: boolean;
  onSelect: (id: string) => void;
  index: number;
};

function CheckMark({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <span
      className={cn(
        'border-sand flex size-6 shrink-0 items-center justify-center rounded-full border transition-[border-color,background-color] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        active && 'border-ink bg-ink',
      )}
      aria-hidden
    >
      {active ? (
        <svg viewBox="0 0 12 12" className="size-3" fill="none">
          <motion.path
            d="M2.5 6.2 L5 8.7 L9.5 3.5"
            stroke="var(--color-brass)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      ) : null}
    </span>
  );
}

export function OptionCard({ option, name, selected, onSelect, index }: OptionCardProps) {
  const reduceMotion = useReducedMotion();
  const inputId = `${name}-${option.id}`;

  return (
    <motion.label
      htmlFor={inputId}
      className={cn(
        'group relative flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-[#FAF7F1] p-3 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'hover:-translate-y-0.5 hover:bg-[#FBF8F3]',
        'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brass has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-cream',
        selected && 'bg-[#FBF8F3]',
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.6,
        delay: reduceMotion ? 0 : 0.12 + index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <input
        id={inputId}
        type="radio"
        name={name}
        value={option.id}
        checked={selected}
        onChange={() => onSelect(option.id)}
        className="sr-only"
      />

      <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
        <Image
          src={option.thumb}
          alt={option.thumbAlt}
          fill
          sizes="56px"
          className="object-cover transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </span>

      <span className="min-w-0 flex-1">
        <span className="text-ink block font-sans text-[12px] font-medium tracking-[0.18em] uppercase">
          {option.label}
        </span>
        <span className="text-muted mt-1 block font-sans text-[13px] leading-snug">
          {option.subtitle}
        </span>
      </span>

      <CheckMark active={selected} />
    </motion.label>
  );
}
