import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/infra/config/site";
import { routes } from "@/shared/constants/routes";

export function Logo() {
  return (
    <Link href={routes.home} aria-label={`${siteConfig.name} home`} className="shrink-0">
      <Image
        src="/images/studio-patron-logo.png"
        alt={`${siteConfig.name} LLP — Home Interior Design Studio`}
        width={215}
        height={35}
        priority
        // className="h-auto w-[clamp(9rem,25vw,17rem)]"
      />
    </Link>
  );
}
