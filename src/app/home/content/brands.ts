export type LogoCrop = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type BrandLogo = {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  crop?: LogoCrop;
};

export type BrandsCategoryId = 'surfaces' | 'furniture-hardware' | 'appliances-bath';

export type BrandsCategory = {
  id: BrandsCategoryId;
  label: string;
  logos: BrandLogo[];
};

export type BrandsContent = {
  title: string;
  description: string;
  categoryAriaLabel: string;
  categories: BrandsCategory[];
};

type LogoSource = Omit<BrandLogo, 'id'>;

const asianPaints: LogoSource = {
  name: 'Asian Paints',
  src: '/images/brands/asian-paints.png',
  width: 866,
  height: 650,
  crop: { x: 69, y: 215, width: 731, height: 219 },
};

const orientbell: LogoSource = {
  name: 'Orientbell Tiles',
  src: '/images/brands/orient-bell.png',
  width: 546,
  height: 185,
};

const jaguar: LogoSource = {
  name: 'Jaguar',
  src: '/images/brands/jaguar.png',
  width: 320,
  height: 320,
  crop: { x: 14, y: 78, width: 296, height: 156 },
};

const bosch: LogoSource = {
  name: 'Bosch',
  src: '/images/brands/bosch.png',
  width: 600,
  height: 600,
  crop: { x: 30, y: 212, width: 540, height: 177 },
};

function eightLogos(prefix: string, logos: readonly LogoSource[]): BrandLogo[] {
  return [...logos, ...logos].map((logo, index) => ({ ...logo, id: `${prefix}-${index}` }));
}

export const brandsContent: BrandsContent = {
  title: 'Trusted by Leading Brands',
  description: 'Many of our projects come from clients who choose to work with us time and again.',
  categoryAriaLabel: 'Brand category',
  categories: [
    {
      id: 'surfaces',
      label: 'Surfaces',
      logos: eightLogos('surfaces', [asianPaints, orientbell, jaguar, bosch]),
    },
    {
      id: 'furniture-hardware',
      label: 'Furniture & Hardware',
      logos: eightLogos('furniture-hardware', [jaguar, bosch, asianPaints, orientbell]),
    },
    {
      id: 'appliances-bath',
      label: 'Appliances & Bath',
      logos: eightLogos('appliances-bath', [bosch, jaguar, orientbell, asianPaints]),
    },
  ],
};
