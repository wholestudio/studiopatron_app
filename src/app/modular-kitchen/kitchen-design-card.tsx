'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import type { KitchenDesignCardItem } from './content/kitchen-designs';
import { routes } from '@/shared/constants/routes';

type KitchenDesignCardProps = {
  item: KitchenDesignCardItem;
};

export function KitchenDesignCard({ item }: KitchenDesignCardProps) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <article className="sp-kd-card">
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="sp-kd-card__image"
      />
      <div className="sp-kd-card__gradient" aria-hidden="true" />

      <div className="sp-kd-card__top">
        <span className="sp-kd-card__category">{item.category}</span>
        <button
          type="button"
          className="sp-kd-card__wishlist focus-visible:outline-focus-ring focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          aria-pressed={wishlisted}
          aria-label={wishlisted ? `Remove ${item.title} from wishlist` : `Add ${item.title} to wishlist`}
          onClick={() => setWishlisted((prev) => !prev)}
        >
          <Image
            src={wishlisted ? '/icons/heart-filled.svg' : '/icons/heart-ourtline.svg'}
            alt=""
            width={22}
            height={21}
            aria-hidden="true"
            className="sp-kd-card__wishlist-icon"
          />
        </button>
      </div>

      <div className="sp-kd-card__bottom">
        <h3 className="type-heading-3 text-text-primary">{item.title}</h3>
        <div className="sp-kd-card__meta">
          <span>{item.material}</span>
          <span>{item.dimensions}</span>
        </div>
        <Link href={routes.contact} className="sp-kd-card__cta">
          <span className="sp-kd-card__cta-label">Get This Design</span>
          <span className="sp-kd-card__cta-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </article>
  );
}
