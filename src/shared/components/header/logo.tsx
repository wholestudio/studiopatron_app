import Image from 'next/image';
import Link from 'next/link';

import { siteConfig } from '@/infra/config/site';
import { routes } from '@/shared/constants/routes';

export function Logo() {
  return (
    <Link href={routes.home} aria-label={`${siteConfig.name} home`} className="min-w-0 shrink">
      <Image
        src="/images/Logo.png"
        alt={`${siteConfig.name} LLP — Home Interior Design Studio`}
        width={215}
        height={35}
        priority
        className="desktop:max-h-none desktop:max-w-[min(100%,13.4375rem)] h-auto max-h-6 w-auto max-w-[min(100%,9rem)]"
      />
    </Link>
  );
}
