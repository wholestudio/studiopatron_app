import Image from "next/image";

import { Container, Panel, Section } from "@/shared/components/layout";

const brands = [
  {
    name: "Asian Paints",
    src: "/images/brands/asian-paints.png",
    width: 866,
    height: 650,
    boxClassName: "top-[12px] left-[5px] h-[54px] w-[180px] overflow-hidden rounded-[325px]",
    imageClassName: "absolute top-[-52.92px] left-[-16.99px] h-[160.1px] w-[213.24px] max-w-none",
  },
  {
    name: "Orient Bell",
    src: "/images/brands/orient-bell.png",
    width: 136,
    height: 46,
    className: "top-[16px] left-[27px] h-[46px] w-[136px]",
  },
  {
    name: "Jaguar",
    src: "/images/brands/jaguar.png",
    width: 77,
    height: 58,
    className: "top-[10px] left-[57px] h-[58px] w-[77px] rounded-[107px]",
  },
  {
    name: "Bosch",
    src: "/images/brands/bosch.png",
    width: 600,
    height: 600,
    boxClassName: "top-[13px] left-[17px] h-[51px] w-[156px] overflow-hidden rounded-[118px]",
    imageClassName: "absolute top-[-61.16px] left-[-8.67px] h-[173.33px] w-[173.33px] max-w-none",
  },
] as const;

export function BrandsSection() {
  return (
    <Section>
      <Container>
        <Panel>
        <div className="mx-auto flex w-full max-w-[982px] flex-col items-center gap-[var(--space-8)]">
          <div className="flex flex-col items-center gap-[var(--space-4)] text-center">
            <div className="w-full max-w-[653px]">
              <h2 className="type-section-title">Trusted by Leading Brands</h2>
            </div>
            <p className="type-lead w-full max-w-[638px] text-primary-300">
              Many of our projects come from clients who choose to work with us time and again.
            </p>
          </div>
          <div className="w-full overflow-x-auto py-[var(--space-4)] desktop:overflow-visible desktop:py-0">
            <ul className="mx-auto flex w-max gap-[var(--space-10)] px-[var(--space-4)]">
              {brands.map((brand) => (
                <li key={brand.name} className="shrink-0">
                  <div className="relative h-[77px] w-[190px] overflow-visible rounded-m bg-surface shadow-brand-card">
                    {"boxClassName" in brand ? (
                      <div className={`absolute ${brand.boxClassName}`}>
                        <Image
                          src={brand.src}
                          alt={brand.name}
                          width={brand.width}
                          height={brand.height}
                          className={brand.imageClassName}
                        />
                      </div>
                    ) : (
                      <Image
                        src={brand.src}
                        alt={brand.name}
                        width={brand.width}
                        height={brand.height}
                        className={`absolute object-contain ${brand.className}`}
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Panel>
      </Container>
    </Section>
  );
}
